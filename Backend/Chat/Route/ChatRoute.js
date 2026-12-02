import express from "express";

import { isAuthorized } from "../../middleware/isAuthorized.js";
import upload from "../../middleware/upload.js";

import {
  getMyChats,
  getChatByBooking,
  getMessages,
  sendMessage,
  deleteMessageForMe,
  deleteMessageForEveryone,
} from "../Controller/ChatController.js";

const ChatRouter = express.Router();

// ======================================
// GET ALL MY CHATS
// ======================================

ChatRouter.get("/all-chats", isAuthorized, getMyChats);

// ======================================
// GET CHAT BY BOOKING ID
// ======================================

ChatRouter.get("/booking/:bookingId", isAuthorized, getChatByBooking);

// ======================================
// GET CHAT MESSAGES
// ======================================

ChatRouter.get("/messages/:chatId", isAuthorized, getMessages);

// ======================================
// SEND MESSAGE
// ======================================

ChatRouter.post(
  "/send-message/:chatId",
  isAuthorized,
  upload.single("image"),
  sendMessage,
);

// ======================================
// DELETE MESSAGE FOR ME
// ======================================

ChatRouter.delete("/messages/:messageId/me", isAuthorized, deleteMessageForMe);

// ======================================
// DELETE MESSAGE FOR EVERYONE
// ======================================

ChatRouter.delete(
  "/messages/:messageId/everyone",
  isAuthorized,
  deleteMessageForEveryone,
);

export default ChatRouter;
