
import MessageModel from "../Model/MessageModel.js";
import ChatModel from "../Model/ChatModel.js";
import cloudinary from "../../configs/cloudinary.js";

// 48 HOURS
const MESSAGE_EXPIRY_TIME = 48 * 60 * 60 * 1000;

export const cleanupOldMessages = async () => {
  try {
    const expiryDate = new Date(Date.now() - MESSAGE_EXPIRY_TIME);

    // Find messages older than 48 hours
    const oldMessages = await MessageModel.find({
      createdAt: { $lte: expiryDate },
    }).select("_id chat image imagePublicId");

    if (oldMessages.length === 0) {
      console.log("No expired messages found");
      return;
    }

    const affectedChats = new Set();

    let deletedCount = 0;

    for (const msg of oldMessages) {
      try {
        // Delete Cloudinary image first
        if (msg.image) {
          if (!msg.imagePublicId) {
            console.error(
              "Image public ID missing. Message skipped:",
              msg._id
            );
            continue;
          }

          const result = await cloudinary.uploader.destroy(
            msg.imagePublicId,
            {
              resource_type: "image",
            }
          );

          // If Cloudinary deletion failed, keep DB message for retry
          if (
            result.result !== "ok" &&
            result.result !== "not found"
          ) {
            console.error(
              "Cloudinary deletion failed:",
              msg.imagePublicId,
              result
            );
            continue;
          }
        }

        // Delete message from MongoDB
        await MessageModel.deleteOne({
          _id: msg._id,
        });

        affectedChats.add(String(msg.chat));

        deletedCount++;
      } catch (error) {
        console.error(
          "Message cleanup error:",
          msg._id,
          error
        );
      }
    }

    // Update latest message preview in affected chats
    for (const chatId of affectedChats) {
      try {
        const latestMessage = await MessageModel.findOne({
          chat: chatId,
        }).sort({ createdAt: -1 });

        await ChatModel.findByIdAndUpdate(chatId, {
          lastMessage: latestMessage
            ? latestMessage.message || "Image"
            : "",
          lastMessageAt: latestMessage
            ? latestMessage.createdAt
            : null,
        });
      } catch (error) {
        console.error(
          "Chat preview update error:",
          chatId,
          error
        );
      }
    }

    console.log(
      `${deletedCount} expired messages deleted successfully`
    );
  } catch (error) {
    console.error("Cleanup Old Messages Error:", error);
  }
};
