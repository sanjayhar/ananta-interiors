import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Services from './components/Services'
import TestimonialsSection from './components/TestimonialsSection'
import ChatAssistant from './components/ChatAssistant'
import WhatsAppButton from './components/WhatsAppButton'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <TestimonialsSection />
      </main>
      <Footer />
      <ChatAssistant />
      <WhatsAppButton />
    </>
  )
}
