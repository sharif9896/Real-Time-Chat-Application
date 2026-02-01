import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ChevronLeft, Loader2, Lock } from 'lucide-react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { BACKEND_URL } from '../utils/utils';
import { useContext } from 'react';
import { useAppContext } from '../context/AppContext';
import Loading from './Loading';
import toast from 'react-hot-toast';

const Verifypagedad = () => {
    const {IsAuth, setIsAuth, setUser, loading1, fetchChats, fetchUsers} = useAppContext();
    const [loading, setloading] = useState(false);
    const [searchparams] = useSearchParams();
    const [otp, setotp] = useState(["", "", "", "", "", ""]);
    const [error, seterror] = useState("");
    const [resentloaing, setresentloading] = useState(false);
    const [timer, settimer] = useState(60);
    const inputRef = useRef([]);
    const navigate = useNavigate();

    const email = localStorage.getItem("user") || "your email";

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                settimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    const handleInputChange = (index, value) => {
        if (value.length > 1) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setotp(newOtp);
        seterror("");

        // Move to next input if value is entered
        if (value && index < 5) {
            inputRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, event) => {
        if (event.key === "Backspace" && !otp[index] && index > 0) {
            inputRef.current[index - 1].focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData("text");
        const digits = pasteData.replace(/\D/g, "").slice(0, 6);
        if (digits.length === 6) {
            const newOtp = digits.split("");
            setotp(newOtp);
            inputRef.current[5].focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const otpString = otp.join("");
        if (otpString.length !== 6) {
            seterror("Please enter all 6-digits!");
            return;
        }
        seterror("");
        setloading(true);

        try {
            const { data } = await axios.post(`${BACKEND_URL}/api/user/verify`, {
                email,
                otp: otpString,
            });
            toast.success(data.message);
            Cookies.set("token", data.token, {
                expires: 15,
                secure: false,
                path: "/",
            });
            setotp(["", "", "", "", "", ""]);
            inputRef.current[0].focus();
            setUser(data.user);
            setIsAuth(true);
            fetchChats();
            fetchUsers();
            navigate("/"); // Navigate to dashboard/home after success
        } catch (e) {
            // Optional chaining to prevent "undefined" errors if server is down
            seterror(e.response?.data?.message || "Connection refused. Is your backend running?");
        } finally {
            setloading(false);
        }
    };

    const handleResend = async () => {
        setresentloading(true);
        seterror("");
        try {
            const { data } = await axios.post(`${BACKEND_URL}/api/user/login`, { email });
            toast.success(data.message);
            settimer(60);
        } catch (e) {
            seterror(e.response?.data?.message || "Failed to resend code.");
        } finally {
            setresentloading(false);
        }
    };

    if(loading1) return <Loading/>

    if(IsAuth) navigate("/chat")

    return (
        <div className='min-h-screen bg-gray-900 flex items-center justify-center p-4'>
            <div className="max-w-md w-full">
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
                    <div className="text-center mb-8 relative">
                        <button onClick={() => navigate("/login")} className='absolute top-0 left-0 p-2 text-gray-300 hover:text-white'>
                            <ChevronLeft className='w-6 h-6' />
                        </button>
                        <div className="mx-auto w-20 h-20 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
                            <Lock size={40} className='text-white' />
                        </div>
                        <h1 className='text-4xl font-bold text-white mb-3'>Verify Your Email</h1>
                        <p className='text-gray-300 text-lg'>We have sent a 6-digit code to</p>
                        <p className='text-blue-400 font-medium'>{email}</p>
                    </div>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                        <div>
                            <label className='block text-sm font-medium text-gray-300 mb-4 text-center'>
                                Enter your 6 digit OTP here
                            </label>
                            <div className="flex justify-center space-x-3">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(e) => (inputRef.current[index] = e)}
                                        type='text'
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleInputChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        onPaste={index === 0 ? handlePaste : undefined}
                                        className='w-12 h-12 text-center text-xl font-bold border-2 border-gray-600 rounded-lg bg-gray-700 text-white focus:border-blue-500 outline-none transition-all'
                                    />
                                ))}
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-900/50 border border-red-700 rounded-lg p-3">
                                <p className='text-red-300 text-sm text-center'>{error}</p>
                            </div>
                        )}

                        <button
                            type='submit'
                            className='w-full bg-blue-600 cursor-pointer text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="flex items-center justify-center gap-2">
                                    <Loader2 className='w-5 h-5 animate-spin' />
                                    Verifying...
                                </div>
                            ) : (
                                <div className="flex items-center justify-center gap-2">
                                    <span>Verify</span>
                                    <ArrowRight className='w-5 h-5' />
                                </div>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className='text-gray-400 text-sm mb-4'>Didn't receive the code?</p>
                        {timer > 0 ? (
                            <p className='text-gray-400 text-sm'>Resend code in {timer} seconds</p>
                        ) : (
                            <button
                                onClick={handleResend}
                                className='text-blue-400 hover:text-blue-300 font-medium disabled:opacity-50'
                                disabled={resentloaing}
                            >
                                {resentloaing ? "Sending..." : "Resend Code"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
// import React from 'react'

// const Verifypagedad = () => {
//   return (
//     <div>Verifypagedad</div>
//   )
// }

export default Verifypagedad