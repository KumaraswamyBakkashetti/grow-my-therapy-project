"use client"

export default function Navbar() {
  return (
    <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
      <div className="text-xl font-light text-forest">
        Dr. Maya Reynolds, PsyD
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm">
        <a className="hover:opacity-70">Home</a>
        <a className="hover:opacity-70">About</a>
        <a className="hover:opacity-70">Services</a>
        <a className="hover:opacity-70">Contact</a>

        <button className="border border-forest px-5 py-2 text-forest hover:bg-sage hover:text-white transition">
          Schedule a Consultation
        </button>
      </div>
    </nav>
  )
}
