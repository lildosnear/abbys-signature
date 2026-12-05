import { useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Gallery from './components/Gallery.jsx'
import BookingForm from './components/BookingForm.jsx'
import { About, Groups, Faq, Footer, WhatsAppFloat } from './components/Sections.jsx'

export default function App() {
  const [selectedService, setSelectedService] = useState('')
  const [status, setStatus] = useState('')
  const bookingRef = useRef(null)

  const handleBook = (serviceName) => {
    setSelectedService(serviceName)
    setStatus(`${serviceName} selected — now pick your date and time.`)
    bookingRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleServiceChange = (name) => {
    setSelectedService(name)
    setStatus('')
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services onBook={handleBook} />
        <Gallery />
        <About />
        <Groups />
        <div ref={bookingRef}>
          <BookingForm
            selectedService={selectedService}
            onServiceChange={handleServiceChange}
            status={status}
          />
        </div>
        <Faq />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
