import React from 'react'
import { useEffect } from 'react'
import axios from 'axios';
import { BACKEND_URL } from '../utils/utils';
import Cookies from 'js-cookie';

const Testing = () => {
    const token = Cookies.get("token");
    useEffect(() => {
        const fetchchats = async(req,res) => {
            try{
                const {data} = await axios.get(`${BACKEND_URL}/api/chats/all`, {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    },
                });
                console.log(data);
            }catch(e){
                console.log(e);
            }
        }
        fetchchats();
    }, [])
  return (
    <div>Testing</div>
  )
}

export default Testing