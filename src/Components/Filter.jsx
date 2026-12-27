
import React from 'react'
import { FaSearch, FaRegCalendarAlt } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

const Filter = () => {
    return (
        <div className='bg-black/75 px-5 sm:px-8 lg:px-10 py-8 sm:py-10'>

            <div className='grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 lg:gap-6 xl:gap-8 max-w-7xl mx-auto'>

                {/* Keywords */}
                <div className='flex flex-col items-start gap-2 w-full'>
                    <h1 className='text-white font-bold text-lg'>
                        Keywords
                    </h1>

                    <div className='flex items-center gap-2 py-2 px-3 bg-[#CFB165] w-full rounded-lg'>
                        <input
                            type="text"
                            placeholder="Search..."
                            className='w-full min-w-0 bg-transparent text-white outline-none placeholder:text-white/70'
                        />

                        <FaSearch className='text-white text-xl shrink-0' />
                    </div>
                </div>


                {/* Activity */}
                <div className='flex flex-col items-start gap-2 w-full'>
                    <h1 className='text-white font-bold text-lg'>
                        Activity
                    </h1>

                    <div className='flex items-center gap-2 py-2 px-3 bg-[#CFB165] w-full rounded-lg'>
                        <select
                            name="activity"
                            className='w-full min-w-0 appearance-none bg-transparent text-white font-bold outline-none cursor-pointer'
                        >
                            <option value="" className='text-black'>Any</option>
                            <option value="option1" className='text-black'>Option 1</option>
                            <option value="option2" className='text-black'>Option 2</option>
                            <option value="option3" className='text-black'>Option 3</option>
                            <option value="option4" className='text-black'>Option 4</option>
                        </select>

                        <IoIosArrowDown className='text-white bg-gray-300/50 rounded-full w-6 h-6 shrink-0' />
                    </div>
                </div>


                {/* Destination */}
                <div className='flex flex-col items-start gap-2 w-full'>
                    <h1 className='text-white font-bold text-lg'>
                        Destination
                    </h1>

                    <div className='flex items-center gap-2 py-2 px-3 bg-[#CFB165] w-full rounded-lg'>
                        <select
                            name="destination"
                            className='w-full min-w-0 appearance-none bg-transparent text-white font-bold outline-none cursor-pointer'
                        >
                            <option value="" className='text-black'>Any</option>
                            <option value="option1" className='text-black'>Option 1</option>
                            <option value="option2" className='text-black'>Option 2</option>
                            <option value="option3" className='text-black'>Option 3</option>
                            <option value="option4" className='text-black'>Option 4</option>
                        </select>

                        <IoIosArrowDown className='text-white bg-gray-300/50 rounded-full w-6 h-6 shrink-0' />
                    </div>
                </div>


                {/* Date */}
                <div className='flex flex-col items-start gap-2 w-full'>
                    <h1 className='text-white font-bold text-lg'>
                        Date
                    </h1>

                    <div className='flex items-center gap-2 py-2 px-3 bg-[#CFB165] w-full rounded-lg'>
                        <input
                            type="date"
                            className='w-full min-w-0 bg-transparent text-white outline-none cursor-pointer'
                        />

                        <FaRegCalendarAlt className='text-white text-xl shrink-0' />
                    </div>
                </div>


                {/* Search Button */}
                <div className='flex items-end w-full min-[400px]:col-span-2 lg:col-span-1'>
                    <button className='bg-[#CFB165] px-5 text-white font-bold cursor-pointer w-full h-11 rounded-lg hover:bg-[#b99b55] transition'>
                        Search
                    </button>
                </div>

            </div>

        </div>
    )
}

export default Filter
