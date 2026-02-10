"use client"

export default function Services() {
  const services = [
    {
      title: "Anxiety & Panic Therapy",
      text:
        "Support for chronic worry, overthinking, physical tension, and feeling constantly on edge.",
    },
    {
      title: "Trauma Therapy",
      text:
        "Carefully paced trauma work focused on safety, nervous-system regulation, and long-term stability.",
    },
    {
      title: "Burnout & Perfectionism",
      text:
        "A space to slow down, reconnect, and build more sustainable ways of living and working.",
    },
  ]

  return (
    <section className="bg-stone py-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-14">
        {services.map((item) => (
          <div
            key={item.title}
            className="bg-white p-10 border border-sage/20 shadow-sm"
          >
            <h3 className="text-xl font-light text-forest">
              {item.title}
            </h3>
            <p className="mt-6 text-textMuted text-sm leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
