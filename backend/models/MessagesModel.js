import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
    chatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chat",
        required: true,
    },
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    text: { type: String },
    image: {
        url: { type: String },
        publicId: { type: String },
    },
    messageType: {
        type: String,
        enum: ["text", "image"],
        default: "text",
    },
    seen: { type: Boolean, default: false },
    seenAt: { type: Date },
}, { timestamps: true });

const Message = mongoose.model("Message", MessageSchema);
export default Message;