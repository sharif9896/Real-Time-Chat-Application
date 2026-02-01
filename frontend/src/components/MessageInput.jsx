import { Loader, Paperclip, Send, X } from 'lucide-react';
import React from 'react'
import { useState } from 'react';

const MessageInput = ({selectedUser, message, setmessage, handlemsgSend}) => {
    const [imageFile, setimageFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!message.trim() && !imageFile) return;

        setIsUploading(true);
        await handlemsgSend(e, imageFile);
        setimageFile(null);
        setIsUploading(false);
    };

    if(!selectedUser) return null;
  return (
    <div>
        <form onSubmit={handleSubmit} className='flex flex-col gap-2 border-t border-gray-700 pt-2'>
            {
                imageFile && <div className="relative w-fit">
                    <img src={URL.createObjectURL(imageFile)} alt="preview" className='w-24 h-24 object-cover rounded-lg border border-gray-600'/>
                    <button type='button' className='absolute -top-2 -right-2 bg-black rounded-full p-1' onClick={() => setimageFile(null)}>
                        <X className='w-4 h-4 text-white'/>
                    </button>
                </div>
            }
            <div className="flex items-center gap-2">
                <label className='cursor-pointer bg-gray-700 hover:bg-gray-600 rounded-lg px-3 py-2 transition-colors'>
                    <Paperclip size={18} className='text-gray-300' />
                    <input type="file" accept='image/*' className='hidden' onChange={(e) => {
                        const file = e.target.files[0];
                        if(file && file.type.startsWith("image/")){
                            setimageFile(file);
                        }
                    }}/>
                </label>
                <input type="text" className='flex-1 bg-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-400' placeholder={imageFile ? "Add a caption..." : "Type a message..."} value={message} onChange={(e) => setmessage(e.target.value)}/>

                <button type='submit' disabled={(!imageFile && !message) || isUploading} className='bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors flex items-center gap-1 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed text-white'>
                    {
                        isUploading ? <Loader className='w-4 h-4 animate-spin'/> : <Send className='w-4 h-4'/>
                    }
                </button>
            </div>

        </form>
    </div>
  )
}

export default MessageInput;