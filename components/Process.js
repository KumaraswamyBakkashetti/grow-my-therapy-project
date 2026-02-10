"use client"

import Image from "next/image"

export default function Process() {
  return (
    <section className="bg-sage/10 py-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        
        {/* Text */}
        <div>
          <h2 className="text-4xl font-light text-forest">
            What therapy can look like
          </h2>

          <div className="w-16 h-px bg-sage my-8"></div>

          <p className="text-textMuted leading-relaxed">
            Therapy is a collaborative process that unfolds at a pace that feels
            safe and supportive. Sessions are structured enough to provide
            direction, while leaving space for reflection, insight, and deeper
            work.
          </p>

          <p className="mt-6 text-textMuted leading-relaxed">
            Together, we work to understand patterns, build emotional awareness,
            and develop practical tools to help you feel more grounded and
            regulated in your daily life.
          </p>
        </div>

        {/* Image */}
        <div>
          <Image
            src="/images/process.png"
            alt="Calm therapy environment designed for reflection and emotional safety"
            width={600}
            height={480}
            className="rounded-lg object-cover h-[480px] w-full"
          />
        </div>
      </div>
    </section>
  )
}
