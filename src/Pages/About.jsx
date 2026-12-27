
import React from 'react'
import Navbar from '../Components/Navbar'
import Train from '../assets/train.gif'
import Story1 from '../assets/Story1.jpg'
import Story2 from '../assets/Story2.jpg'
import Footer from '../Components/Footer'

const About = () => {
    return (
        <>
            {/* Hero Section */}
            <section>
                <div
                    style={{ backgroundImage: `url("https://images.unsplash.com/photo-1583065689608-42b2a025a124?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")` }}
                    className='w-full min-h-[600px] h-screen bg-center bg-cover bg-no-repeat'
                >
                    <Navbar />

                    <div className='flex flex-col items-center text-center px-4 pt-32 sm:pt-36 md:pt-40 lg:pt-44 gap-3'>

                        <h1 className='text-white font-bold text-3xl sm:text-4xl md:text-5xl'>
                            Welcome to
                        </h1>

                        <h1 className='text-4xl sm:text-5xl md:text-6xl font-extrabold text-white'>
                            <span className='text-[#FFD979]'>Van Lang</span> Tour
                        </h1>

                        <button className='bg-[#CFB165] text-black font-bold px-5 py-2 rounded-xl cursor-pointer mt-3 hover:bg-[#e2c47b] transition'>
                            View Page
                        </button>

                    </div>
                </div>
            </section>


            {/* About Section */}
            <section className='px-5 sm:px-10 md:px-16 lg:px-24 xl:px-35 py-12 sm:py-16 md:py-20 bg-black'>

                <div className='max-w-6xl mx-auto'>

                    {/* Story 1 */}
                    <div className='flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-20'>

                        <img
                            src={Story1}
                            alt="Our Story"
                            className='w-full max-w-[280px] h-[300px] sm:h-[350px] md:h-[400px] object-cover rounded-xl'
                        />

                        <div className='flex flex-col items-start gap-4 sm:gap-5 w-full md:max-w-[350px]'>

                            <h1 className='text-[#CFB165] text-3xl sm:text-4xl font-bold'>
                                Our Story
                            </h1>

                            <p className='text-white text-base sm:text-lg font-bold leading-relaxed'>
                                At Van Lang Tour, we believe that every journey holds the promise of adventure, discovery, and unforgettable memories. Established with a passion for travel and a commitment to seamless experiences, we are your trusted partner in exploring the world through train travel.
                            </p>

                        </div>

                    </div>


                    {/* Story 2 */}
                    <div className='flex flex-col-reverse md:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-20 mt-16 sm:mt-20 md:mt-24'>

                        <div className='flex flex-col items-start gap-4 sm:gap-5 w-full md:max-w-[350px]'>

                            <h1 className='text-[#CFB165] text-3xl sm:text-4xl font-bold'>
                                Who We Are
                            </h1>

                            <p className='text-white text-base sm:text-lg font-bold leading-relaxed'>
                                Van Lang Tour is a dedicated online platform designed to revolutionize the way you embark on train journeys. Whether you're a first-time traveler, a seasoned explorer, or planning a memorable trip with family and friends, we're here to make your travel dreams a reality.
                            </p>

                        </div>

                        <img
                            src={Story2}
                            alt="Who We Are"
                            className='w-full max-w-[280px] h-[300px] sm:h-[350px] md:h-[400px] object-cover rounded-xl'
                        />

                    </div>


                    {/* Our Mission */}
                    <div className='flex flex-col items-center text-center mt-20 sm:mt-24 md:mt-28'>

                        <h1 className='text-[#CFB165] text-3xl sm:text-4xl font-bold'>
                            Our Mission
                        </h1>

                        <p className='text-white text-base sm:text-lg font-bold leading-relaxed mt-5 max-w-4xl'>
                            Our mission is simple: to provide you with a hassle-free and enjoyable travel experience. We understand that the journey itself is an integral part of your adventure, and that's why we're committed to offering a wide selection of train routes, impeccable service, and competitive prices.
                        </p>

                    </div>

                </div>

            </section>


            {/* Footer */}
            <Footer />
        </>
    )
}

export default About
