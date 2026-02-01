import TryCatch from "../middlewares/TryCatch.js";
import Chat from "../models/ChatModel.js";
import Message from "../models/MessagesModel.js";
import { getRecieverSocketId, io } from "../config/socket.js";

// --- CREATE CHAT ---
export const createChat = TryCatch(async (req, res) => {
    const userId = req.userId || req.user?._id; 
    const { otherUserId } = req.body;

    if (!otherUserId) return res.status(400).json({ message: "Other user ID is required" });

    let existingChat = await Chat.findOne({
        users: { $all: [userId, otherUserId], $size: 2 },
    });

    if (existingChat) {
        return res.json({ message: "Chat already exists", chatId: existingChat._id });
    }

    const newChat = await Chat.create({ users: [userId, otherUserId] });
    return res.status(201).json({ message: "New Chat Created", chatId: newChat._id });
});

// --- GET ALL CHATS ---
export const getallChats = TryCatch(async (req, res) => {
    const userId = req.userId || req.user?._id;

    const chats = await Chat.find({ users: userId })
        .sort({ updatedAt: -1 })
        .populate("users", "-password")
        .populate("latestMessage");

    const chatwithUserData = await Promise.all(chats.map(async (chat) => {
        const otherUser = chat.users.find(u => u._id.toString() !== userId.toString());

        const unseenCount = await Message.countDocuments({
            chatId: chat._id, // Updated field name
            sender: { $ne: userId },
            seen: false
        });

        return {
            user: otherUser || { name: "Deleted User" },
            chat: {
                ...chat.toObject(),
                unseenCount,
            },
        };
    }));

    return res.json({ chats: chatwithUserData });
});

// --- SEND MESSAGE ---
export const sendMessage = TryCatch(async (req, res) => {
    const userId = req.userId || req.user?._id;
    const { chatId, text } = req.body;
    const imagefile = req.file;

    // Debugging log - check your terminal if it fails
    if (!chatId) {
        console.log("Validation Failed: req.body is", req.body);
        return res.status(400).json({ message: "Chat ID is required" });
    }

    const chat = await Chat.findById(chatId);
    if (!chat) return res.status(404).json({ message: "Chat not found" });

    const otherUser = chat.users.find((id) => id.toString() !== userId.toString());
    const otherUserId = otherUser ? otherUser.toString() : null;
    
    let isrecieverInChatRoom = false;
    if (otherUserId && io) {
        const recieverSocketId = getRecieverSocketId(otherUserId);
        if (recieverSocketId) {
            const receiversocket = io.sockets.sockets.get(recieverSocketId);
            if (receiversocket && receiversocket.rooms.has(chatId)) {
                isrecieverInChatRoom = true;
            }
        }
    }

    let messageData = {
        chatId: chatId, 
        sender: userId,
        text: text || "",
        messageType: "text", // Default
        seen: isrecieverInChatRoom,
        seenAt: isrecieverInChatRoom ? new Date() : null,
    };

    if (imagefile) {
        messageData.image = { url: imagefile.path, publicId: imagefile.filename };
        messageData.messageType = "image";
    }

    const newMessage = await Message.create(messageData);
    const populatedMessage = await Message.findById(newMessage._id).populate("sender", "-password");

    await Chat.findByIdAndUpdate(chatId, {
        latestMessage: newMessage._id,
        updatedAt: new Date(),
    });

    if (io) {
        io.to(chatId).emit("newMessage", populatedMessage);
    }

    res.status(201).json({ message: "Sent", data: populatedMessage });
});

// --- GET MESSAGES BY CHAT ---
export const getMessagesByChat = TryCatch(async (req, res) => {
    const userId = req.userId || req.user?._id;
    const { chatId } = req.params;

    const chat = await Chat.findById(chatId).populate("users", "-password");
    if (!chat) return res.status(404).json({ message: "Chat not found" });

    // Updated field name from 'chat' to 'chatId'
    await Message.updateMany(
        { chatId: chatId, sender: { $ne: userId }, seen: false },
        { seen: true, seenAt: new Date() }
    );

    // Updated field name from 'chat' to 'chatId'
    const chatMessages = await Message.find({ chatId: chatId })
        .sort({ createdAt: 1 })
        .populate("sender", "-password");

    const otherUser = chat.users.find(u => u._id.toString() !== userId.toString());

    res.json({ messages: chatMessages, otherUser });
});