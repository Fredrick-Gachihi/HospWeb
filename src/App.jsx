import { Routes, Route } from 'react-router-dom'
import './App.css'

import Home from './Components/Home'
import Insurances from './Components/Insurance'
import Contact from './Components/Contact'
import Services from './Components/Services'
import Career from './Components/Career'
import Header from './Components/Header' // 👈 import your header

function App() {
  return (
    <>
      <Header /> {/* 👈 always visible */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/insurances' element={<Insurances />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/career" element={<Career />} />
      </Routes>
    </>
  )
}

export default App