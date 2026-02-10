"use client"

import Image from "next/image"
 
export default function Hero() {
  return (
    <section className="bg-sage/10">
      <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-20 items-center">
        
        <div>
          <h1 className="text-4xl md:text-5xl font-light text-forest leading-tight max-w-xl">
            Anxiety & trauma therapy for adults in Santa Monica, CA
          </h1>

          <div className="w-20 h-px bg-sage my-8"></div>

          <p className="text-textMuted max-w-md">
            If you appear calm and capable on the outside but feel anxious,
            exhausted, or constantly on edge inside, you’re not alone.
          </p>

          <button className="mt-10 bg-sage text-white px-8 py-3 hover:bg-forest transition">
            Schedule a Consultation
          </button>
        </div>

        <Image
  src="/images/hero.png"
  alt="Calm therapy space in Santa Monica"
  width={600}
  height={520}
  className="rounded-lg object-cover h-[520px] w-full"
/>

      </div>
    </section>
  )
}
