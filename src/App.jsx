import React from 'react'
import Home from './Pages/Home'
import Main from "./Pages/Main"
import About from "./Pages/About"
import Login from "./Pages/Login"
import Bookings from "./Pages/Bookings"
import Register from './Pages/Register'
import { Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
    </>
  )
}

export default App