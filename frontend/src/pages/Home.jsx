import React from 'react'
import ChatPage from './ChatPage';
import { useAppContext } from '../context/AppContext';

const Homes = () => {
    
        const {user, chats} = useAppContext();
        console.log(user);
        console.log(chats);
  return (
    <div>
        <ChatPage />
    </div>
  )
}

export default Homes;