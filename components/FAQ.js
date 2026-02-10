"use client"

export default function FAQ() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
        <h2 className="text-4xl font-light text-forest">
          Frequently Asked Questions
        </h2>

        <div className="space-y-8 text-textMuted">
          <div>
            <strong>Who do you work with?</strong>
            <p className="mt-2">
              I work with adults dealing with anxiety, trauma, burnout,
              perfectionism, and chronic stress.
            </p>
          </div>

          <div>
            <strong>Do you offer in-person sessions?</strong>
            <p className="mt-2">
              Yes. I offer in-person therapy in Santa Monica and telehealth
              across California.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
