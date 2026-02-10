"use client"

import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Intro from "../components/Intro"
import Services from "../components/Services"
import Process from "../components/Process"
import Testimonials from "../components/Testimonials"
import FAQ from "../components/FAQ"
import CTA from "../components/CTA"
import Footer from "../components/Footer"
import OurOffice from "../components/OurOffice"


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Intro />
      <OurOffice />
      <Services />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
