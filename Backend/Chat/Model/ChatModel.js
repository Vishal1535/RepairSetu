import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema(
  {
    // Booking reference
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
      unique: true,
    },

    // User and Mechanic participants
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],

    // Last message details
    lastMessage: {
      type: String,
      default: "",
    },

    lastMessageAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const ChatModel = mongoose.model("Chat", ChatSchema);

export default ChatModel;
