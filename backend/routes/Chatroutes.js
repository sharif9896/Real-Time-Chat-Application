import express from "express";
import { createChat, getallChats, getMessagesByChat, sendMessage } from "../controllers/ChatControllers.js";
import AuthenticatedRequest from "../middlewares/IsAuth.js";
import upload from "../config/multer.js";

const chatRouter = express.Router();

// Note: If your server.js uses app.use("/api/chats", chatRouter)
// then these paths will be /api/chats/create, /api/chats/all, etc.

chatRouter.post("/create", AuthenticatedRequest, createChat);
chatRouter.get("/all", AuthenticatedRequest, getallChats);
chatRouter.post("/message", AuthenticatedRequest, upload.single('image'), sendMessage);
chatRouter.get("/messages/:chatId", AuthenticatedRequest, getMessagesByChat);

export default chatRouter;