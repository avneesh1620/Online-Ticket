
import React from 'react'
import Navbar from '../Components/Navbar'
import Hero from "../assets/hero.jpg"
import { IoIosArrowDown } from "react-icons/io"
import { FaRegCalendarAlt } from "react-icons/fa"
import Footer from "../Components/Footer"

const Register = () => {
    return (
        <>
            {/* Hero Section */}
            <section>
                <div
                    style={{ backgroundImage: `url(${Hero})` }}
                    className='w-full min-h-screen bg-center bg-cover bg-no-repeat pb-12'
                >
                    <Navbar />

                    <form className='w-[92%] max-w-[650px] min-h-[610px] mx-auto mt-8 sm:mt-10 bg-white/70 rounded-2xl overflow-hidden pb-8'>

                        {/* Step Indicator */}
                        <div className='w-full flex relative mt-8 h-10 px-2 sm:px-0'>

                            <div className='w-[33.33%] h-10 bg-[#CFB165] flex justify-center items-center text-lg text-white font-bold [clip-path:polygon(75%_0%,98%_50%,75%_100%,0%_100%,0_50%,0%_0%)] absolute top-0 left-0 z-10'>
                                1
                            </div>

                            <div className='w-[40%] h-10 bg-[#9B844A] flex justify-center items-center text-lg text-white font-bold [clip-path:polygon(75%_0%,98%_50%,75%_100%,0%_100%,0_50%,0%_0%)] absolute top-0 left-[30%] z-[5]'>
                                2
                            </div>

                            <div className='w-[35%] h-10 bg-[#5B4E2B] flex justify-center items-center text-lg text-white font-bold absolute right-0 top-0'>
                                3
                            </div>

                        </div>

                        {/* Heading */}
                        <div className='mt-14 px-5 sm:px-8'>
                            <h1 className='text-xl sm:text-2xl font-bold'>
                                Ready to join Van Lang Tour? Let's get started
                            </h1>

                            <p className='text-xs sm:text-sm mt-1'>
                                We need a few details about you to create your account profile
                            </p>
                        </div>

                        {/* Preferred Location */}
                        <div className='flex flex-col items-start gap-1 px-5 sm:px-8 mt-5'>
                            <label className='text-sm'>Preferred Location *</label>

                            <div className='flex items-center justify-between gap-6 py-2 px-3 bg-[#CFB165] w-full max-w-[220px] rounded-lg shadow-[3px_3px_10px_grey]'>
                                <select name="location" className='appearance-none text-white font-medium text-sm sm:text-md bg-transparent w-full outline-none'>
                                    <option value="">English</option>
                                    <option value="option1">Option 1</option>
                                    <option value="option2">Option 2</option>
                                    <option value="option3">Option 3</option>
                                    <option value="option4">Option 4</option>
                                </select>

                                <IoIosArrowDown className='shrink-0 text-[#CFB165] bg-white rounded-full w-5 h-5' />
                            </div>
                        </div>

                        {/* Details Form */}
                        <div className='mt-5 px-5 sm:px-8'>

                            <p className='text-sm font-medium'>Name *</p>

                            <p className='text-xs sm:text-sm font-medium mt-1'>
                                In order to earn and redeem points, your name must match the name on your government issued ID photo used when travelling.
                            </p>

                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3'>

                                <input
                                    type="text"
                                    placeholder='Last Name [Example: Singh]'
                                    className='w-full min-w-0 py-2 px-3 bg-[#CFB165] rounded-xl placeholder:text-sm placeholder:text-gray-500/70 placeholder:font-bold shadow-[3px_3px_10px_grey] outline-none'
                                />

                                <input
                                    type="text"
                                    placeholder='Middle Name'
                                    className='w-full min-w-0 py-2 px-3 bg-[#CFB165] rounded-xl placeholder:text-sm placeholder:text-gray-500/70 placeholder:font-bold shadow-[3px_3px_10px_grey] outline-none'
                                />

                                <input
                                    type="text"
                                    placeholder='First Name'
                                    className='w-full min-w-0 py-2 px-3 bg-[#CFB165] rounded-xl placeholder:text-sm placeholder:text-gray-500/70 placeholder:font-bold shadow-[3px_3px_10px_grey] outline-none'
                                />

                                <div className='flex items-center justify-between py-2 px-3 bg-[#CFB165] w-full min-w-0 rounded-lg shadow-[3px_3px_10px_grey]'>
                                    <select name="title" className='appearance-none text-gray-600 font-bold text-sm bg-transparent w-full outline-none'>
                                        <option value="">English</option>
                                        <option value="option1">Option 1</option>
                                        <option value="option2">Option 2</option>
                                        <option value="option3">Option 3</option>
                                        <option value="option4">Option 4</option>
                                    </select>

                                    <IoIosArrowDown className='shrink-0 text-[#CFB165] bg-gray-300 rounded-full w-5 h-5' />
                                </div>

                            </div>

                            {/* Date of Birth */}
                            <div className='mt-5 flex flex-col items-start gap-2'>
                                <label className='text-sm font-medium'>
                                    Date of Birth *
                                </label>

                                <div className='flex items-center justify-between py-2 px-3 bg-[#CFB165] w-full sm:max-w-[504px] rounded-lg shadow-[3px_3px_10px_grey]'>
                                    <input
                                        type="date"
                                        name="dob"
                                        className='w-full min-w-0 bg-transparent text-sm outline-none'
                                    />

                                    <FaRegCalendarAlt className='shrink-0 text-white text-xl ml-2' />
                                </div>
                            </div>

                        </div>

                        {/* Next Button */}
                        <button
                            type="submit"
                            className='px-8 py-2 rounded-xl bg-[#CFB165] text-sm font-bold block mx-auto mt-8 sm:mt-10 shadow-[3px_3px_10px_grey] hover:bg-[#b99c54] transition'
                        >
                            Next
                        </button>

                    </form>
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </>
    )
}

export default Register
