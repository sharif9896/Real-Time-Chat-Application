// useSocket.js (or inside your App.js)
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const useUserStatus = (currentUserId) => {
  const [onlineList, setOnlineList] = useState([]); // List of online User IDs

  useEffect(() => {
    if (!currentUserId) return;

    const socket = io('http://localhost:5000', {
      query: { userId: currentUserId }
    });

    // Get initial list of online users
    socket.on('online_list', (users) => {
      setOnlineList(users);
    });

    // Listen for individual changes
    socket.on('user_status', ({ userId, status }) => {
      setOnlineList((prev) => {
        if (status === 'online') {
          return prev.includes(userId) ? prev : [...prev, userId];
        } else {
          return prev.filter(id => id !== userId);
        }
      });
    });

    return () => socket.disconnect();
  }, [currentUserId]);

  return onlineList;
};


export default useUserStatus;