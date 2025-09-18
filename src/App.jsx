import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './component/Navbar'
import {Routes, Route } from 'react-router-dom'
import Home from './component/Home'
import './App.css'
import About from './component/About'
import Contact from './component/Contact'
import Tour from './component/Tour'
import Service from './component/Service'
import Guide from './component/Guide'
import Booking from './component/Booking'
import Hotel from './component/Hotel'

function App() {
  
  return (
    <>
     <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about'element={<About/>}></Route>
      <Route path='contacts' element={<Contact/>}></Route>
      <Route path='tours' element={<Tour/>}></Route>
      <Route path='services' element={<Service/>}></Route>
      <Route path='guide' element={<Guide/>}></Route>
      <Route path='/booking'element={<Booking/>}></Route>
      <Route path='/hotels' element={<Hotel/>}></Route>
     </Routes>
    </>
  )
}

export default App
