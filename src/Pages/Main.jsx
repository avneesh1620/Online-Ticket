
import React from 'react'
import Navbar from '../Components/Navbar'
import Train from '../assets/train.gif'
import Footer from "../Components/Footer"

const Main = () => {
    return (
        <>
            {/* Hero Section */}
            <section>
                <div
                    style={{ backgroundImage: `url("https://images.unsplash.com/photo-1583065689608-42b2a025a124?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")` }}
                    className='w-full min-h-[600px] h-screen bg-center bg-cover bg-no-repeat relative'
                >

                    <Navbar />

                    {/* Hero Content */}
                    <div className='flex flex-col items-center justify-center text-center px-4 pt-32 sm:pt-36 md:pt-40 lg:pt-44 gap-3'>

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


            {/* Footer */}
            <Footer />
        </>
    )
}

export default Main
