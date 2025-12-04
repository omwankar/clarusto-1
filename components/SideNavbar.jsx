"use client"

import { useState, useRef, useEffect } from "react"
import { Facebook, Instagram, Twitter, Menu, X } from "lucide-react"
import Link from "next/link"

export default function SideNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <>
      {/* Left Vertical Navbar */}
      <div
        className="
          fixed left-0 top-0 z-30 
          w-16 sm:w-20 h-full 
          bg-black/40 backdrop-blur-md
          border-r border-white/10
          flex flex-col items-center py-6 gap-6
        "
      >
        {/* Logo */}
        <div className="w-12 sm:w-16">
          <img
            src="/clarusto-logo.png"
            alt="Logo"
            className="w-full h-auto object-contain opacity-90"
          />
        </div>

        {/* Hamburger Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-white shadow-lg"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Social Icons */}
        <div className="flex flex-col gap-3 mt-auto mb-4">
          <a className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all">
            <Facebook size={18} />
          </a>
          <a className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all">
            <Instagram size={18} />
          </a>
          <a className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all">
            <Twitter size={18} />
          </a>
        </div>
      </div>

      {/* Slide-out Menu */}
      <div
        ref={menuRef}
        className={`
          fixed top-0 left-16 sm:left-20 
          z-20 w-56 h-auto max-h-96
          bg-black/60 backdrop-blur-xl shadow-xl
          border border-white/10 rounded-b-xl
          transform transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <nav className="flex flex-col gap-2 p-6 pt-8 text-white">
          <Link href="/" className="px-4 py-3 rounded-lg hover:bg-white/20">Home</Link>
          <Link href="/about" className="px-4 py-3 rounded-lg hover:bg-white/20">About</Link>
          <Link href="/sustainability" className="px-4 py-3 rounded-lg hover:bg-white/20">Impact</Link>
          <Link href="/contact" className="px-4 py-3 rounded-lg hover:bg-white/20">Contact</Link>
        </nav>
      </div>
    </>
  )
}
