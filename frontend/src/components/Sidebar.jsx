import { CornerDownLeft, CornerDownRight, CornerUpLeft, LogOut, MessageCircle, Plus, Search, UserCircle, X } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import UserList from './UserList';

const Sidebar = ({ 
    SidebarOpen, 
    setshowAlluser, 
    setSidebarOpen, 
    showAllUsers, 
    users, 
    loggedIn, 
    chats, 
    selectedUser, 
    setselectedUser, 
    handlelogout, 
    createChat, 
    onlineusers = [],
    setuser1 // Added this to update the header name immediately
}) => {
    const [searchQuery, setsearchQuery] = useState("");
    const currentUserId = loggedIn?._id;
    const userorigin = users || [];
    const chatsorigin = chats || [];

    return (
        <div className={`fixed z-20 sm:static top-0 left-0 h-screen w-80 bg-gray-900 border-r border-gray-700 transform ${
            SidebarOpen ? "translate-x-0" : "-translate-x-full"
        } sm:translate-x-0 transition-transform duration-300 flex flex-col`}>
            
            <div className="p-6 border-gray-700 ">
                <div className="sm:hidden flex justify-end mb-0">
                    <button onClick={() => setSidebarOpen(false)} className='p-2 hover:bg-gray-700 rounded-lg transition-colors'>
                        <X className='w-5 h-5 text-gray-300' />
                    </button>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-600 rounded-lg">
                            <MessageCircle className='w-5 h-5 text-white' />
                        </div>
                        <h2 className='text-xl font-bold text-white'>{showAllUsers ? "New Chat" : "Messages"}</h2>
                    </div>
                    <button 
                        onClick={() => {
                            setshowAlluser((prev) => !prev);
                            setsearchQuery("");
                        }} 
                        className={`p-2.5 rounded-lg transition-colors cursor-pointer ${
                            showAllUsers ? "bg-red-600 hover:bg-red-700 text-white" : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                    >
                        {showAllUsers ? <X className='w-4 h-4' /> : <Plus className='w-4 h-4' />}
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-hidden px-4 py-2">
                {showAllUsers ? (
                    <div className="space-y-4 h-full flex flex-col">
                        <div className="relative">
                            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
                            <input 
                                type="text" 
                                value={searchQuery} 
                                onChange={(e) => setsearchQuery(e.target.value)} 
                                placeholder='Search Users...' 
                                className='w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500' 
                            />
                        </div>
                        <div className="space-y-2 overflow-y-auto flex-1 pb-4">
                            {userorigin
                                .filter((u) => u._id !== currentUserId && u.name?.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map((u) => (
                                    <button 
                                        key={u._id} 
                                        className='w-full text-left p-4 rounded-lg flex items-center gap-4 border border-gray-700 hover:border-gray-600 hover:bg-gray-800 transition-colors' 
                                        onClick={() => {
                                            setuser1(u); // Sets the header user immediately
                                            createChat(u);
                                        }}
                                    >
                                        <div className="relative">
                                            <UserCircle className='w-10 h-10 text-gray-300' />
                                            {onlineusers.includes(u._id) && (
                                                <span className='absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-gray-900'></span>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className='font-medium text-white'>{u.name}</div>
                                            <div className="text-xs text-gray-400">
                                                <UserList users={users} currentUserId={u._id}></UserList>
                                            </div>
                                        </div>
                                    </button>
                                ))
                            }
                        </div>
                    </div>
                ) : chatsorigin.length > 0 ? (
                    <div className="space-y-2 overflow-y-auto h-full pb-4">
                        {chatsorigin.map((chatItem) => {
                            const chat = chatItem.chat;
                            const latestMessage = chat?.latestMessage;
                            const isSelected = selectedUser === chat?._id;
                            const unseenCount = chat?.unseenCount || 0;
                            const otherUser = chat?.users?.find(u => u._id !== currentUserId);

                            return (
                                <button 
                                    key={chat?._id}
                                    onClick={() => {
                                        setuser1(otherUser); // Remove "Unknown" by setting the actual user
                                        setselectedUser(chat?._id);
                                        setSidebarOpen(false);
                                    }} 
                                    className={`w-full text-left rounded-lg transition-colors p-3 border border-gray-700 mb-2 flex items-center gap-3 ${
                                        isSelected ? "bg-blue-600 border-blue-500" : "hover:bg-gray-800"
                                    }`}
                                >
                                    <div className="relative shrink-0">
                                        <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center">
                                            <UserCircle className='w-8 h-8 text-gray-300' />
                                        </div>
                                        {otherUser && onlineusers.includes(otherUser._id) && (
                                            <span className='absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-gray-900'></span>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-0.5">
                                            <span className={`font-semibold truncate ${isSelected ? "text-white" : "text-gray-200"}`}>
                                                {otherUser?.name || "Deleted User"}
                                            </span>
                                            {unseenCount > 0 && (
                                                <div className="bg-red-600 text-white text-[10px] font-bold rounded-full h-5 min-w-5 flex items-center justify-center px-1">
                                                    {unseenCount > 99 ? "99+" : unseenCount}
                                                </div>
                                            )}
                                        </div>
                                        {latestMessage && (
                                            <div className="flex items-center gap-1">
                                                {latestMessage.sender === currentUserId ? (
                                                    <CornerDownRight size={12} className='text-green-400' />
                                                ) : (
                                                    <CornerDownLeft size={12} className={isSelected ? 'text-blue-200' : 'text-blue-400'} />
                                                )}
                                                <span className={`text-sm truncate flex-1 ${isSelected ? "text-blue-100" : "text-gray-400"}`}>
                                                    {latestMessage.text}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="p-4 bg-gray-800 rounded-full mb-4">
                            <MessageCircle className='w-8 h-8 text-gray-400' />
                        </div>
                        <p className='text-gray-400 font-medium'>No Conversations yet</p>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-gray-700 space-y-2">
                <Link to='/profile' className='flex items-center gap-3 px-3 py-3 border border-gray-600 cursor-pointer rounded-lg hover:bg-gray-800 transition-colors'>
                    <div className="p-1.5 bg-gray-700 rounded-lg">
                        <UserCircle className='w-4 h-4 text-gray-300' />
                    </div>
                    <span className='font-medium text-gray-300'>Profile</span>
                </Link>

                <button onClick={handlelogout} className='w-full flex items-center cursor-pointer justify-start border border-red-400 gap-3 px-3 py-3 rounded-lg hover:bg-red-600 transition-colors group'>
                    <div className="p-1.5 bg-red-600 rounded-lg">
                        <LogOut className='w-4 h-4 text-white' />
                    </div>
                    <span className='font-medium text-red-400 group-hover:text-white'>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;