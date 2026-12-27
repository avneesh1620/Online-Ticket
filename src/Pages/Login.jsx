
import React, { useState } from 'react'
import Navbar from '../Components/Navbar'
import Hero from "../assets/hero.jpg"
import Logo from "../assets/logo.png"
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import Footer from '../Components/Footer'

const Login = () => {

    const [showPassword, setShowPassword] = useState(false)

    return (
        <>
            {/* Hero Section */}
            <section>
                <div
                    style={{ backgroundImage: `url(${Hero})` }}
                    className='w-full min-h-[650px] h-screen bg-center bg-cover bg-no-repeat'
                >
                    <Navbar />

                    {/* Login Form */}
                    <form className='w-[90%] max-w-[380px] min-h-[400px] bg-white/85 rounded-2xl mx-auto mt-10 sm:mt-12 px-6 sm:px-8 py-6'>

                        {/* Logo */}
                        <div className='flex items-center gap-3'>

                            <img
                                src={Logo}
                                alt="Van Lang Tour Logo"
                                className='w-7 h-9 object-contain'
                            />

                            <div>
                                <h1 className='text-[#CFB165] font-bold'>
                                    Van Lang <span className='text-black'>Tour</span>
                                </h1>

                                <p className='text-[10px] font-bold'>
                                    Welcome to Van Lang Tour!
                                </p>
                            </div>

                        </div>


                        {/* Input Fields */}
                        <div className='flex flex-col gap-12 mt-14'>

                            {/* Email / Phone */}
                            <input
                                type="text"
                                placeholder='Phone Number / Email'
                                className='w-full bg-transparent outline-none border-b-2 border-gray-400 pb-2 placeholder:text-base sm:placeholder:text-lg placeholder:text-gray-500 font-medium'
                            />


                            {/* Password */}
                            <div className='flex items-center border-b-2 border-gray-400'>

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder='Password'
                                    className='w-full min-w-0 bg-transparent outline-none pb-2 placeholder:text-base sm:placeholder:text-lg placeholder:text-gray-500 font-medium'
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className='pb-2 text-gray-600 cursor-pointer'
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                                </button>

                            </div>

                        </div>


                        {/* Remember & Forgot Password */}
                        <div className='flex items-center justify-between gap-2 py-6'>

                            <div className='flex items-center gap-1'>
                                <input
                                    type="checkbox"
                                    id="remember"
                                    className="w-3 h-3 cursor-pointer"
                                />

                                <label htmlFor="remember" className='text-xs font-medium cursor-pointer'>
                                    Remember
                                </label>
                            </div>

                            <a href="#" className='text-xs font-medium hover:text-[#CFB165] transition'>
                                Forgot Password?
                            </a>

                        </div>


                        {/* Login Button */}
                        <button
                            type="submit"
                            className='bg-[#CFB165] py-2 px-10 text-sm font-bold text-white rounded-lg block mx-auto mt-3 hover:bg-[#b99b55] transition cursor-pointer'
                        >
                            Login
                        </button>

                    </form>

                </div>
            </section>


            {/* Footer */}
            <Footer />

        </>
    )
}

export default Login
