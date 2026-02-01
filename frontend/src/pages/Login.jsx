import axios from 'axios';
import { ArrowRight, Loader2, Mail } from 'lucide-react';
import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BACKEND_URL } from '../utils/utils';
import { useAppContext } from '../context/AppContext';
import Loading from '../components/Loading';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setemail] = useState("");
    const [loading, setloading] = useState(false);
    const navigate = useNavigate();
    const {IsAuth, loading1} = useAppContext();

    const handleSubmit = async (e) => {
        console.log(email);
        e.preventDefault();
        setloading(true);

        try {
            const { data } = await axios.post(`${BACKEND_URL}/api/user/login`, { email });
            toast.success(data.message);
            navigate("/verify");
            localStorage.setItem("user", data.email)
        } catch (e) {
            toast.error(e.response.data.message);
        } finally {
            setloading(false);
        }
    }

    if(loading1) return <Loading/>

    if(IsAuth) navigate("/chat");
    return (
        <div className='min-h-screen bg-gray-900 flex items-center justify-center p-4'>
            <div className="max-w-md w-full">
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
                    <div className="text-center mb-8">
                        <div className="mx-auto w-20 h-20 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                            <Mail size={40} className='text-white' />
                        </div>
                        <h1 className='text-4xl font-bold text-white mb-3'>
                            Welcome To ChatApp
                        </h1>
                        <p className='text-gray-300 text-lg'>
                            Enter your email to continue your journey
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                        <div className="">
                            <label htmlFor="email" className='block text-sm font-medium text-gray-300 mb-2'>
                                Email Address
                            </label>
                            <input type="email" onChange={(e) => setemail(e.target.value)} id='email' className='w-full px-4 py-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400' placeholder='Enter Your email address' required />
                        </div>
                        <button type='submit' className='w-full bg-blue-600 cursor-pointer text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed' disabled={loading}>
                            {
                                loading ? (<>
                                    <div className="flex items-center justify-center gap-2">
                                        <Loader2 className='w-5 h-5'/>
                                        Sending an OTP to you email.....
                                    </div>
                                </>) : (
                                    <>
                                        <div className="flex items-center justify-center gap-2">
                                            <span>Send Verification Code</span>
                                            <ArrowRight className='w-5 h-5' />
                                        </div>

                                    </>
                                )
                            }
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login;