"use client"

import { useState } from "react"
import Image from "next/image"

export default function OurOffice() {
  const images = [
    {
      src: "/images/office/office1.jpeg",
      alt: "Therapy office in Santa Monica with natural light",
    },
    {
      src: "/images/office/office2.jpeg",
      alt: "Private counseling space designed for calm and comfort",
    },
    {
      src: "/images/office/office3.png",
      alt: "Comfortable and quiet therapy room interior",
    },
  ]

  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="bg-white py-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        
        {/* Text */}
        <div>
          <h2 className="text-4xl font-light text-forest">
            A calm, private space for in-person therapy
          </h2>

          <div className="w-16 h-px bg-sage my-8"></div>

          <p className="text-textMuted leading-relaxed max-w-md">
            My Santa Monica office is a quiet, grounding space designed to help
            you feel at ease from the moment you arrive. With natural light,
            comfortable seating, and a simple, uncluttered environment, the
            space supports calm reflection and focused work.
          </p>

          <p className="mt-6 text-sm text-textMuted">
            123th Street 45 W, Santa Monica, CA 90401
          </p>
        </div>

        {/* Images */}
        <div className="grid grid-cols-2 gap-6">
          
          {/* BIG IMAGE */}
          <div className="col-span-2">
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              width={900}
              height={600}
              className="rounded-lg object-cover h-[420px] w-full cursor-pointer"
            />
          </div>

          {/* SMALL IMAGES */}
          {images.map((img, index) => {
            if (index === activeIndex) return null

            return (
              <div
                key={img.src}
                onClick={() => setActiveIndex(index)}
                className="cursor-pointer"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={450}
                  height={300}
                  className="rounded-lg object-cover h-[220px] w-full opacity-90 hover:opacity-100 transition"
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
