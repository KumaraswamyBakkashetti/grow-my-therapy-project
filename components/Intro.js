"use client"

import Image from "next/image"

export default function Intro() {
  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        
        {/* Image */}
        <div>
          <Image
            src="/images/Dr. Maya Reynolds.png"
            alt="Dr. Maya Reynolds, PsyD – Clinical Psychologist in Santa Monica"
            width={500}
            height={600}
            className="rounded-lg object-cover"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-4xl font-light text-forest">
            Meet Dr. Maya Reynolds, PsyD
          </h2>

          <div className="w-16 h-px bg-sage my-8"></div>

          <p className="text-textMuted leading-relaxed">
            I’m a licensed clinical psychologist based in Santa Monica, California,
            offering therapy for adults who feel overwhelmed by anxiety, stress,
            or the lingering effects of past experiences.
          </p>

          <p className="mt-6 text-textMuted leading-relaxed">
            My approach is warm, collaborative, and grounded—integrating
            evidence-based methods such as CBT, EMDR, mindfulness-based practices,
            and body-oriented techniques to support both emotional and
            physiological well-being.
          </p>
        </div>
      </div>
    </section>
  )
}
