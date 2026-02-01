import { Menu, UserCircle } from 'lucide-react'
import React from 'react'
import UserList from './UserList';
import UserLists from './UserLists';

const ChatHeader = ({ users, user, setSidebaropen, isTyping, onlineusers = [] }) => {
    // Check if the current user object exists and its ID is in the online list
    const isOnlineUser = user?._id && onlineusers.includes(user._id);

    return (
        <div className="relative">
            <div className="sm:hidden fixed top-4 right-4 z-30">
                <button 
                    onClick={() => setSidebaropen(true)} 
                    className='p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700'
                >
                    <Menu className='w-5 h-5 text-gray-200' />
                </button>
            </div>

            <div className="mb-6 bg-gray-800 rounded-lg border border-gray-700 p-6">
                <div className="flex items-center gap-4">
                    {user?.name ? (
                        <>
                            <div className="relative">
                                <div className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center">
                                    <UserCircle className="w-10 h-10 text-gray-300" />
                                </div>

                                
                                <UserLists users={users} currentUserId={user._id}/>
                                {/* {isOnlineUser && (
                                    <span className='absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-gray-800'>
                                        <span className='absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75'></span>
                                    </span>
                                )} */}
                            </div>

                            <div className="flex-1 min-w-0">
                                <h2 className='text-2xl font-bold text-white truncate'>
                                    {user.name}
                                </h2>
                                <div className="flex items-center gap-2">
                                    {isTyping ? (
                                        <span className='text-blue-500 font-medium text-sm'>typing...</span>
                                    ) : (

                                        <UserList users={users} currentUserId={user._id}/>
                                        // <div className="flex items-center gap-2">
                                        //     <div className={`w-2 h-2 rounded-full ${isOnlineUser ? "bg-green-500" : "bg-gray-500"}`}></div>
                                        //     <span className={`text-sm font-medium ${isOnlineUser ? "text-green-500" : "text-gray-400"}`}>
                                        //         {isOnlineUser ? "Online" : "Offline"}
                                        //     </span>
                                        // </div>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center">
                                <UserCircle className='w-8 h-8 text-gray-300' />
                            </div>
                            <div className="">
                                <h2 className='text-2xl font-bold text-gray-400'>Select a conversation</h2>
                                <p className='text-sm text-gray-500 mt-1'>Choose a chat from the sidebar to start messaging</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ChatHeader;