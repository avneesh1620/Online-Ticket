
import React, { useState } from 'react'
import Logo from "../assets/logo.png"
import { Link } from 'react-router-dom'
import { FaBars, FaTimes } from "react-icons/fa"

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => {
        setMenuOpen(false)
    }

    return (
        <nav className='relative flex items-center justify-between py-5 md:py-6 px-5 sm:px-10 lg:px-20 xl:px-35 bg-black/75'>

            {/* Logo */}
            <Link to="/home" className='flex items-center gap-2' onClick={closeMenu}>
                <img src={Logo} alt="Van Lang Tour Logo" className='w-8 h-8' />

                <h1 className='text-white font-bold text-lg whitespace-nowrap'>
                    <span className='text-[#CFB165]'>Van Lang</span> Tour
                </h1>
            </Link>


            {/* Desktop Menu */}
            <ul className='hidden md:flex items-center gap-6 lg:gap-10 text-gray-300 font-bold'>

                <Link to="/home" className='hover:text-[#CFB165] transition'>Home</Link>

                <Link to="/about" className='hover:text-[#CFB165] transition'>About Us</Link>

                <Link to="/bookings" className='hover:text-[#CFB165] transition'>Booking</Link>

                <Link to="/login" className='hover:text-[#CFB165] transition'>Login</Link>

                <Link to="/register">
                    <button className='bg-[#CFB165] text-black font-bold px-4 py-2 rounded-xl cursor-pointer hover:bg-[#e2c47b] transition'>
                        Sign up
                    </button>
                </Link>

            </ul>


            {/* Mobile Hamburger Button */}
            <button
                onClick={() => setMenuOpen(!menuOpen)}
                className='md:hidden text-white text-2xl cursor-pointer'
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
            >
                {menuOpen ? <FaTimes /> : <FaBars />}
            </button>


            {/* Mobile Menu */}
            {menuOpen && (

                <div className='absolute top-full left-0 w-full bg-black/95 flex flex-col items-center gap-6 py-7 text-gray-300 font-bold md:hidden z-50'>

                    <Link to="/home" onClick={closeMenu} className='hover:text-[#CFB165]'>
                        Home
                    </Link>

                    <Link to="/about" onClick={closeMenu} className='hover:text-[#CFB165]'>
                        About Us
                    </Link>

                    <Link to="/bookings" onClick={closeMenu} className='hover:text-[#CFB165]'>
                        Booking
                    </Link>

                    <Link to="/login" onClick={closeMenu} className='hover:text-[#CFB165]'>
                        Login
                    </Link>

                    <Link to="/register" onClick={closeMenu}>
                        <button className='bg-[#CFB165] text-black font-bold px-6 py-2 rounded-xl cursor-pointer'>
                            Sign up
                        </button>
                    </Link>

                </div>

            )}

        </nav>
    )
}

export default Navbar
