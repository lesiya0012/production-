import React from 'react'
import Navbar from './components/Navbar'
import Hero from './pages/Hero'
import About from './pages/About'
import Services from './pages/Services'
import Clients from './pages/Clients'
import Testimonial from './pages/Testimonial'
import WhatsApp from './components/Whatsapp'
import ContactForm from './pages/ContactForm'

function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <WhatsApp/>
      <About/>
      <Services/>
      <Clients/>
      <Testimonial/>
      <ContactForm/>
    </div>
  )
}

export default App
