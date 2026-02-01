import React, { createContext, useContext, useState, useEffect } from 'react';
import { BACKEND_URL } from '../utils/utils';
import axios from 'axios';
import Cookies from 'js-cookie';
import { Toaster } from 'react-hot-toast';
import { io } from "socket.io-client"; 

const CHAT_SERVICE_URL = "http://localhost:5000";
const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('light');
    const [IsAuth, setIsAuth] = useState(false);
    const [loading1, setloading1] = useState(true);
    const [chats, setchats] = useState([]);
    const [users, setUsers] = useState([]);
    const [socket, setSocket] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]); 

    async function fetchUser() {
        try {
            const token = Cookies.get("token");
            if (!token) {
                setloading1(false);
                return;
            }
            const { data } = await axios.get(`${BACKEND_URL}/api/user/profile`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setUser(data.user);
            setIsAuth(true);
        } catch (e) {
            console.error("Fetch user error:", e);
        } finally {
            setloading1(false);
        }
    }

    async function fetchUsers() {
        try {
            const token = Cookies.get("token");
            if (!token) {
                setloading1(false);
                return;
            }
            const { data } = await axios.get(`${BACKEND_URL}/api/user/user/all`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setUsers(data.users);
            setIsAuth(true);
        } catch (e) {
            console.error("Fetch users error:", e);
        } finally {
            setloading1(false);
        }
    }

    // Renamed to camelCase: fetchChats
    async function fetchChats() {
      try {
            const token = Cookies.get("token");
            if (!token) {
                setloading1(false);
                return;
            }
            const { data } = await axios.get(`${BACKEND_URL}/api/chats/all`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setchats(data.chats);
            setIsAuth(true);
        } catch (e) {
            console.error("Fetch chats error:", e);
        } finally {
            setloading1(false);
        }
    }

    useEffect(() => {
        fetchUser();
        fetchUsers();
        fetchChats();
    }, []);

    useEffect(() => {
        if (!loading1 && user?._id) {
            const newSocket = io(CHAT_SERVICE_URL, {
                query: { userId: user._id }
            });

            setSocket(newSocket);

            newSocket.on("getOnlineUsers", (users) => {
                setOnlineUsers(users);
            });

            return () => {
                newSocket.close();
                setSocket(null);
            };
        } else if (!loading1 && !user && socket) {
            socket.close();
            setSocket(null);
        }
    }, [user?._id, loading1]); 

    const contextValue = {
        user, setUser, 
        chats, setchats, 
        IsAuth, setIsAuth,
        users, setUsers, 
        loading1, 
        theme, setTheme,
        socket, 
        onlineUsers,
        fetchChats // Added this to the export
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children }
            <Toaster />
        </AppContext.Provider>
    );
};

export default AppProvider;

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};