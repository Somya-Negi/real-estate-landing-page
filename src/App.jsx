import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Footer from './components/Footer'
import Properties from './components/Properties'
import Contact from './components/Contact'


function App() {

  return (
    <div>
      <Navbar />
      <Hero />
      <Properties />
      <Benefits />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
