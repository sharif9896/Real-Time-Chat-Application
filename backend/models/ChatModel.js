import mongoose from 'mongoose';

const ChatSchema = new mongoose.Schema({
    // Using ObjectId allows you to use .populate('users') 
    users: [{
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', // Assumes your User model is named 'User'
        required: true
    }],
    latestMessage: {
        // Storing just the text is fine, but often you'll want the Message ID
        text: { type: String },
        sender: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User' 
        },
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now }
    },
}, {
    timestamps: true,
});

const Chat = mongoose.model("Chat", ChatSchema);
export default Chat;