import React from 'react'
import Layout from '@/components/Layout'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import About from '@/components/About'
import Testimonials from '@/components/Testimonials'
import AppointmentBooking from '@/components/AppointmentBooking'
import Contact from '@/components/Contact'

const HomePage: React.FC = () => {
  return (
    <Layout
      title="KFO³ - Moderne Kieferorthopädie in Bonn | Dr. Jan Altrock"
      description="Praxis für innovative Kieferorthopädie in Bonn. Aligner-Therapie, Lingualtechnik & feste Zahnspangen. Smart, ästhetisch, persönlich - Ihr Spezialist für Zahnkorrekturen."
      keywords="Kieferorthopäde Bonn, Dr. Jan Altrock, Aligner, Lingualtechnik, feste Zahnspange, Zahnkorrektur, KFO3, digitale Kieferorthopädie"
      canonical="https://kfo3.de/"
    >
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <AppointmentBooking />
      <Contact />
    </Layout>
  )
}

export default HomePage