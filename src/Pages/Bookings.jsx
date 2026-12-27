
import React from 'react'
import Booking from "../assets/Booking.jpg"
import Navbar from '../Components/Navbar'
import Filter from '../Components/Filter'
import { FaTrainSubway } from "react-icons/fa6";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import Footer from "../Components/Footer"

const Bookings = () => {

    const bookings = [
        {
            id: 1,
            departure: "Sai Gon",
            arrival: "Ha Noi",
            departureTime: "12:00",
            arrivalTime: "12:00",
            class: "first class",
            duration: "24hrs00min travel",
            price: "1,000,000"
        },
        {
            id: 2,
            departure: "Sai Gon",
            arrival: "Ha Noi",
            departureTime: "12:00",
            arrivalTime: "12:00",
            class: "first class",
            duration: "24hrs00min travel",
            price: "1,000,000"
        },
        {
            id: 3,
            departure: "Sai Gon",
            arrival: "Ha Noi",
            departureTime: "12:00",
            arrivalTime: "12:00",
            class: "first class",
            duration: "24hrs00min travel",
            price: "1,000,000"
        }
    ]

    return (
        <>
            {/* Booking Section */}
            <section>
                <div
                    style={{ backgroundImage: `url(${Booking})` }}
                    className='w-full min-h-screen bg-cover bg-center bg-no-repeat pb-12'
                >

                    <Navbar />

                    {/* Filter */}
                    <div className='w-full'>
                        <Filter />
                    </div>


                    {/* Booking Cards */}
                    <div className='flex flex-col gap-6 sm:gap-8 py-10 sm:py-12 px-4 sm:px-8 items-center'>

                        {bookings.map((booking) => (

                            <div
                                key={booking.id}
                                className='w-full max-w-[630px] flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-5 bg-white/90 px-5 sm:px-8 md:px-10 py-6 sm:py-8 pr-14 rounded-2xl relative shadow-lg'
                            >

                                {/* Train Route */}
                                <div className='flex items-center justify-between sm:justify-start gap-3 sm:gap-4 w-full sm:w-auto'>

                                    {/* Departure */}
                                    <div className='flex flex-col'>
                                        <h1 className='font-bold text-xl sm:text-2xl'>
                                            {booking.departureTime}
                                        </h1>

                                        <h1 className='text-base sm:text-xl font-bold text-gray-600'>
                                            {booking.departure}
                                        </h1>
                                    </div>


                                    {/* Train Icon */}
                                    <div className='flex items-center justify-center'>
                                        <FaTrainSubway className='text-2xl sm:text-3xl text-black' />
                                    </div>


                                    {/* Arrival */}
                                    <div className='flex flex-col'>
                                        <h1 className='font-bold text-xl sm:text-2xl'>
                                            {booking.arrivalTime}
                                        </h1>

                                        <h1 className='text-base sm:text-xl font-bold text-gray-600'>
                                            {booking.arrival}
                                        </h1>
                                    </div>

                                </div>


                                {/* Journey Details */}
                                <div className='flex flex-col gap-1 sm:ml-auto sm:mb-4'>
                                    <p className='text-xs sm:text-sm font-medium text-gray-700'>
                                        {booking.class} - {booking.duration}
                                    </p>

                                    <p className='text-xs text-[#cba543] flex items-center gap-1 font-medium cursor-pointer'>
                                        Details

                                        <span className='w-2 h-2 block rounded-full bg-[#cba543]'></span>
                                    </p>
                                </div>


                                {/* Price */}
                                <h1 className='text-sm sm:text-base font-bold sm:absolute sm:bottom-3 sm:right-16'>
                                    Price{" "}
                                    <span className='text-[#cba543]'>
                                        {booking.price}
                                    </span>{" "}
                                    VND
                                </h1>


                                {/* Arrow Button */}
                                <div className='w-9 sm:w-10 h-full absolute right-0 top-0 bg-[#cba543] rounded-tr-2xl rounded-br-2xl flex justify-center items-center text-3xl'>
                                    <IoIosArrowDroprightCircle />
                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            </section>


            {/* Footer */}
            <Footer />

        </>
    )
}

export default Bookings
