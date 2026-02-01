import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loading from '../components/Loading';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import Cookies from 'js-cookie';
import { BACKEND_URL } from '../utils/utils';
import axios from 'axios';
import ChatHeader from '../components/ChatHeader';
import ChatMessages from '../components/ChatMessages';
import MessageInput from '../components/MessageInput';
import { useAppContext } from '../context/AppContext';

const ChatPage = () => {
    const { loading1, IsAuth, logout, chats, user, users, fetchChats, setchats, onlineUsers, socket } = useAppContext();

    const [selectedUser, setSelectedUser] = useState(null); 
    const [message, setmessage] = useState("");
    const [siderbarOption, setSidebarOption] = useState(false);
    const [messages, setmessages] = useState([]);
    const [user1, setuser1] = useState(null); 
    const [showAlluser, setshowAlluser] = useState(false);
    const [istyping, setistyping] = useState(false);
    const [typingTimeOut, settypingTimeOut] = useState(null);
    const navigate = useNavigate();

    const handlelogout = () => logout();

    // --- NEW: Added createChat function to resolve ReferenceError ---
    const createChat = async (otherUser) => {
        const token = Cookies.get("token");
        try {
            const { data } = await axios.post(
                `${BACKEND_URL}/api/chats/create`, 
                { otherUserId: otherUser._id },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // Refresh the chat list so the new chat appears in the sidebar
            await fetchChats();
            
            // Select the chat and UI cleanup
            setSelectedUser(data.chatId);
            setuser1(otherUser);
            setshowAlluser(false); 
            toast.success("Chat started");
        } catch (e) {
            console.error("Error creating chat:", e);
            toast.error(e.response?.data?.message || "Error starting chat");
        }
    };

    async function getMessages() {
        if (!selectedUser) return;
        const token = Cookies.get("token");
        try {
            const { data } = await axios.get(`${BACKEND_URL}/api/chats/messages/${selectedUser}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setmessages(data.messages || []);
            if (data.otherUser) setuser1(data.otherUser); 
            await fetchChats(); 
        } catch (e) {
            console.error("Error fetching messages", e);
        }
    }

    const moveChatToTop = (chatId, newMessage, updatedUnseenCount = true) => {
        setchats((prev) => {
            if (!prev) return [];
            const updatedChates = [...prev];
            const chatIndex = updatedChates.findIndex(item => item.chat?._id === chatId);

            if (chatIndex !== -1) {
                const [moveChat] = updatedChates.splice(chatIndex, 1);
                const updatedChatObj = {
                    ...moveChat,
                    chat: {
                        ...moveChat.chat,
                        latestMessage: newMessage,
                        updatedAt: new Date().toISOString(),
                        unseenCount: updatedUnseenCount && user && newMessage.sender !== user._id 
                            ? (moveChat.chat.unseenCount || 0) + 1 
                            : moveChat.chat.unseenCount || 0,
                    },
                };
                updatedChates.unshift(updatedChatObj);
            }
            return updatedChates;
        });
    };

const handlemsgSend = async (e, imageFile) => {
    if (e) e.preventDefault();
    
    // Ensure we have a valid ID string
    const currentChatId = typeof selectedUser === 'object' ? selectedUser._id : selectedUser;

    if ((!message.trim() && !imageFile) || !currentChatId) {
        toast.error("Please select a chat or enter a message");
        return;
    }

    // Handle Typing Socket
    if (typingTimeOut) {
        clearTimeout(typingTimeOut);
        settypingTimeOut(null);
    }
    socket.emit("stopTyping", { chatId: currentChatId, userId: user?._id });

    const token = Cookies.get("token");
    try {
        const formData = new FormData();
        // Crucial: Append chatId first
        formData.append("chatId", currentChatId);
        
        if (message.trim()) formData.append("text", message);
        if (imageFile) formData.append("image", imageFile);

        const { data } = await axios.post(`${BACKEND_URL}/api/chats/message`, formData, {
            headers: { 
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data" 
            },
        });

        const newMsg = data.data;
        setmessages((prev) => [...prev, newMsg]);
        setmessage("");
        moveChatToTop(currentChatId, newMsg, false);
    } catch (e) {
        console.error("Send error details:", e.response?.data);
        toast.error(e.response?.data?.message || "Error sending message");
    }
};

    useEffect(() => {
        if (selectedUser && socket) {
            getMessages();
            setistyping(false);
            socket.emit("joinChat", selectedUser);
            return () => socket.emit("leaveChat", selectedUser);
        }
    }, [selectedUser, socket]);

    useEffect(() => {
        if (!IsAuth && !loading1) navigate("/login");
    }, [IsAuth, loading1, navigate]);

    if (loading1) return <Loading />;

    return (
        <div className="min-h-screen flex bg-gray-900 text-white relative overflow-hidden">
            <Sidebar 
                SidebarOpen={siderbarOption} 
                setSidebarOpen={setSidebarOption} 
                showAllUsers={showAlluser} 
                setshowAlluser={setshowAlluser} 
                users={users} 
                loggedIn={user} 
                chats={chats} 
                selectedUser={selectedUser} 
                setselectedUser={setSelectedUser} 
                handlelogout={handlelogout} 
                createChat={createChat} // Now correctly defined above
                onlineusers={onlineUsers}
                setuser1={setuser1} 
            />
            <div className="flex-1 flex flex-col bg-white/5 border border-white/10 justify-between p-4 backdrop-blur-xl">
                <ChatHeader users={users} user={user1} setSidebaropen={setSidebarOption} isTyping={istyping} onlineusers={onlineUsers} />
                <ChatMessages selectedUser={selectedUser} messages={messages} loggedIn={user} />
                <MessageInput selectedUser={selectedUser} message={message} setmessage={setmessage} handlemsgSend={handlemsgSend} />
            </div>
        </div>
    );
};

export default ChatPage;