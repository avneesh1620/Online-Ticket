
import React from 'react'
import { FaFacebook, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className='px-5 sm:px-10 md:px-16 lg:px-24 xl:px-35 pt-12 sm:pt-16 lg:pt-20 pb-10 bg-black text-white'>

            {/* Footer Top Content */}
            <div className='flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10'>

                <div className='max-w-[600px]'>
                    <h1 className='text-white font-bold text-2xl sm:text-3xl max-w-[350px]'>
                        WE ARE VERY HAPPY THAT YOU CHOOSE US
                    </h1>

                    <p className='mt-4 text-sm sm:text-base text-gray-300 leading-relaxed'>
                        Thank you for trusting us for choosing trips, exploring, traveling with relatives and friends or for your own experiences.
                    </p>
                </div>


                {/* Footer Links */}
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-10 xl:gap-16'>

                    {/* Home */}
                    <div className='flex flex-col gap-2.5'>
                        <h1 className='text-[#CFB165] font-extrabold text-2xl sm:text-3xl'>
                            home
                        </h1>

                        <ul className='flex flex-col items-start gap-2 text-gray-300 font-bold'>
                            <li>
                                <a href="/about" className='hover:text-[#CFB165] transition'>
                                    about us
                                </a>
                            </li>

                            <li>
                                <a href="/bookings" className='hover:text-[#CFB165] transition'>
                                    booking
                                </a>
                            </li>
                        </ul>
                    </div>


                    {/* Contact Us */}
                    <div className='flex flex-col gap-2.5'>
                        <h1 className='text-[#CFB165] font-extrabold text-2xl sm:text-3xl'>
                            contact us
                        </h1>

                        <ul className='flex flex-col items-start gap-2 text-gray-300 font-bold'>
                            <li>
                                <a href="tel:0703169545" className='hover:text-[#CFB165] transition'>
                                    0703169545
                                </a>
                            </li>

                            <li className='break-all'>
                                <a href="mailto:contact@vanlang.tour" className='hover:text-[#CFB165] transition'>
                                    contact@vanlang.tour
                                </a>
                            </li>
                        </ul>
                    </div>


                    {/* Follow Us */}
                    <div className='flex flex-col gap-2.5'>
                        <h1 className='text-[#CFB165] font-extrabold text-2xl sm:text-3xl'>
                            follow us
                        </h1>

                        <ul className='flex flex-col items-start gap-2 text-gray-300 font-bold'>

                            <li className='flex items-center gap-2'>
                                <FaFacebook className='text-lg' />
                                <a href="#" className='hover:text-[#CFB165] transition'>
                                    Facebook
                                </a>
                            </li>

                            <li className='flex items-center gap-2'>
                                <FaInstagram className='text-lg' />
                                <a href="#" className='hover:text-[#CFB165] transition'>
                                    Instagram
                                </a>
                            </li>

                        </ul>
                    </div>

                </div>

            </div>


            {/* Copyright */}
            <hr className='mt-12 sm:mt-16 lg:mt-20 border-gray-700' />

            <p className='text-xs text-gray-500 mt-6 sm:mt-8 text-center sm:text-left'>
                © VanLangTour 2023
            </p>

        </footer>
    )
}

export default Footer
