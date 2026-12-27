
import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Hero from "../assets/hero.jpg"
import Monitor from "../assets/monitor.png"
import Internet from "../assets/internet.png"
import Filter from '../Components/Filter'
import Hero2 from "../assets/hero2.jpg"
import Danang from "../assets/danang.jpg"
import Halong from "../assets/halong.jpg"
import Hanoi from "../assets/hanoi.png"
import { FaRegClock } from "react-icons/fa";

const Home = () => {

    const tours = [
        {
            image: Hanoi,
            title: "Sài gòn - hà nội",
            location: "hà nội",
            price: "$60"
        },
        {
            image: Danang,
            title: "Hà nội - đà nẵng",
            location: "Dà nẵng",
            price: "$30"
        },
        {
            image: Halong,
            title: "Bắc ninh - hạ long",
            location: "Vịnh hạ long",
            price: "$10"
        }
    ]

    return (
        <>
            {/* Hero Section */}
            <section>
                <div
                    style={{ backgroundImage: `url(${Hero})` }}
                    className='w-full min-h-[600px] h-screen bg-center bg-cover bg-no-repeat'
                >
                    <Navbar />

                    <div className='flex flex-col items-start gap-3 px-6 sm:px-12 md:px-20 lg:px-32 xl:px-52 pt-36 sm:pt-44 md:pt-48 lg:pt-52'>

                        <h1 className='text-[#FFD979] font-extrabold text-2xl sm:text-3xl'>
                            Relax with
                        </h1>

                        <h1 className='text-4xl sm:text-5xl md:text-6xl font-extrabold text-white'>
                            Van Lang Tour
                        </h1>

                        <button className='bg-[#CFB165] text-black font-bold px-5 py-2 rounded-xl cursor-pointer mt-3 hover:bg-[#e2c47b] transition'>
                            Read More!
                        </button>

                    </div>
                </div>
            </section>


            {/* Info Section */}
            <section className='flex flex-col lg:flex-row items-center justify-center gap-5 sm:gap-7 px-5 sm:px-8 py-10'>

                {/* Left Box */}
                <div className='flex flex-col sm:flex-row items-center gap-4 bg-[#CFB165] w-full max-w-[450px] min-h-[150px] rounded-2xl px-5 sm:px-7 py-6'>

                    <img src={Monitor} alt="Monitor" className='w-16 sm:w-20 shrink-0' />

                    <p className='text-base sm:text-lg font-bold text-white text-center sm:text-left'>
                        It’s very easy to order a train ticket online, VLT E-ticket can not be lost or forgotten at home
                    </p>

                </div>

                {/* Right Box */}
                <div className='flex flex-col sm:flex-row items-center gap-4 bg-[#CFB165] w-full max-w-[450px] min-h-[150px] rounded-2xl px-5 sm:px-7 py-6'>

                    <img src={Internet} alt="Internet" className='w-16 sm:w-20 shrink-0' />

                    <p className='text-base sm:text-lg font-bold text-white text-center sm:text-left'>
                        To order ticket all you need is Internet, a couple minutes and a payment card. Grab bonuses and discounts.
                    </p>

                </div>

            </section>


            {/* Popular Tour Section */}
            <section>
                <div
                    style={{ backgroundImage: `url(${Hero2})` }}
                    className='w-full min-h-screen bg-center bg-cover bg-no-repeat py-10 sm:py-14'
                >

                    {/* Filter */}
                    <div className='px-4 sm:px-8'>
                        <Filter />
                    </div>


                    <div className='flex flex-col gap-8 sm:gap-10 mt-12 sm:mt-16'>

                        {/* Heading */}
                        <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-5 sm:px-10 lg:px-16 xl:px-24'>

                            <h1 className='text-white font-bold text-2xl sm:text-3xl'>
                                Popular Tour Package
                            </h1>

                            <h1 className='text-[#edd79f] font-extrabold cursor-pointer'>
                                View All Tours
                            </h1>

                        </div>


                        {/* Tour Cards */}
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-5 sm:px-8 lg:px-12 max-w-6xl mx-auto w-full'>

                            {tours.map((tour, index) => (

                                <div
                                    key={index}
                                    className='w-full h-[280px] relative rounded-2xl overflow-hidden'
                                >

                                    {/* Background Image */}
                                    <div
                                        style={{ backgroundImage: `url(${tour.image})` }}
                                        className='w-full h-full bg-center bg-cover bg-no-repeat blur-[2px] scale-105'
                                    ></div>


                                    {/* Bottom Info */}
                                    <div className='w-full h-[72px] bg-white absolute bottom-0 flex flex-col items-start gap-1 pt-2 pl-4'>

                                        <h1 className='text-lg sm:text-xl font-bold'>
                                            {tour.title}
                                        </h1>

                                        <div className='flex gap-2 text-gray-600 font-bold items-center'>

                                            <FaRegClock />

                                            <h1>31 hours</h1>

                                        </div>

                                    </div>


                                    {/* Price Button */}
                                    <button className='py-1.5 px-4 bg-white text-black text-sm rounded-2xl font-bold absolute top-3 left-3'>
                                        from {tour.price}
                                    </button>


                                    {/* Location */}
                                    <h1 className='text-3xl sm:text-4xl text-white font-extrabold absolute top-[35%] left-0 w-full text-center px-2'>
                                        {tour.location}
                                    </h1>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>
            </section>


            {/* Footer */}
            <Footer />

        </>
    )
}

export default Home
