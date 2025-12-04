"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

const slides = [
  {
    id: 1,
    title: "Logistics Excellence",
    subtitle: "Delivering Precision, Speed, and Reliability Across Borders",
    bgImage: "/Gemini_Generated_Image_cigeh3cigeh3cige.png",
    company: "Claustro Logistic",
    accentColor: "#3B82F6",
    exploreLink: "https://clarustologistics.com/",
  },
  {
    id: 2,
    title: "Digital Innovation Hub",
    subtitle: "Empowering the Future with Intelligent IT Solutions",
    bgImage: "/it-datacenter.jpg",
    company: "Claustro IT",
    accentColor: "#10B981",
    exploreLink: "https://clarusto.co.uk/", // update if needed
  },
  {
    id: 3,
    title: "Global Trade Partners",
    subtitle: "Expanding Your Reach Through Smart Global Connections",
    bgImage: "/global-trading-floor-with-world-map-shipping-conta.jpg",
    company: "Claustro Trading",
    accentColor: "#8B5CF6",
    exploreLink: "/trading", // update if needed
  },
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const containerRef = useRef(null)
  const [touchStart, setTouchStart] = useState(0)
  const [mouseStart, setMouseStart] = useState(0)
  const [swipeDirection, setSwipeDirection] = useState(null)

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlay(false)
  }

  const nextSlide = () => {
    setSwipeDirection("left")
    setTimeout(() => setSwipeDirection(null), 600)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setSwipeDirection("right")
    setTimeout(() => setSwipeDirection(null), 600)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlay(false)
  }

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = (e) => {
    const end = e.changedTouches[0].clientX
    const distance = touchStart - end

    if (distance > 50) nextSlide()
    if (distance < -50) prevSlide()
  }

  const handleMouseDown = (e) => setMouseStart(e.clientX)

  const handleMouseUp = (e) => {
    const distance = mouseStart - e.clientX
    if (distance > 50) nextSlide()
    if (distance < -50) prevSlide()
  }

  return (
    <main
      className="relative w-full h-screen overflow-hidden bg-slate-900"
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Slides Container */}
      <div className="relative w-full h-full cursor-grab active:cursor-grabbing">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-700
                ${isActive ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
                ${isActive && swipeDirection === "left"
                  ? "animate-slideInLeft"
                  : isActive && swipeDirection === "right"
                    ? "animate-slideInRight"
                    : ""
                }
              `}
            >
              {/* ⭐ Clarusto Logo on All Slides */}
              <div className="absolute top-6 left-5 sm:left-5 z-10">
                <img
                  src="/clarusto white.png"
                  alt="Clarusto Logo"
                  className="h-8 sm:h-10 md:h-12 w-auto object-contain"
                />
              </div>


              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('${slide.bgImage}')`,
                  animation: isActive ? "zoom 6s ease-out forwards" : "none",
                }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-slate-900/30" />

              {/* Slide Content */}
              <div className="relative h-full flex flex-col justify-center items-center px-8 md:px-16 lg:px-32">
                <div className="max-w-2xl text-center">
                  <div className="mb-6 inline-block animate-fadeIn mx-auto">
                    <span
                      className="px-4 py-2 rounded-full text-sm font-semibold text-white"
                      style={{ backgroundColor: slide.accentColor }}
                    >
                      {slide.company}
                    </span>
                  </div>

                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 animate-slideUp">
                    {slide.title}
                  </h1>

                  <p
                    className="text-xl md:text-2xl text-slate-200 mb-8 animate-slideUp"
                    style={{ animationDelay: "0.1s" }}
                  >
                    {slide.subtitle}
                  </p>

                  {/* ⭐ Explore Button with Individual Company Link */}
                  <Link
                    href={slide.exploreLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 text-sm rounded-full font-semibold text-white transition-all hover:scale-105 animate-slideUp flex items-center justify-center"
                    style={{
                      backgroundColor: slide.accentColor,
                      animationDelay: "0.2s",
                    }}
                  >
                    Explore
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Next Slide Button */}
      <button
        onClick={nextSlide}
        onMouseEnter={() => setIsAutoPlay(false)}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 hover:bg-white/40 text-white"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all rounded-full ${index === currentSlide ? "w-8 h-3 bg-white" : "w-3 h-3 bg-white/40 hover:bg-white/60"
              }`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="absolute top-8 right-8 z-20 text-white/60 font-mono text-sm">
        <span className="font-bold text-white">{String(currentSlide + 1).padStart(2, "0")}</span>
        <span className="mx-2">/</span>
        <span>{String(slides.length).padStart(2, "0")}</span>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes zoom { from { transform: scale(1); } to { transform: scale(1.1); } }
        @keyframes slideInLeft { from {opacity:0; transform:translateX(100px);} to {opacity:1; transform:translateX(0);} }
        @keyframes slideInRight { from {opacity:0; transform:translateX(-100px);} to {opacity:1; transform:translateX(0);} }
        @keyframes fadeIn { from {opacity:0;} to {opacity:1;} }
        @keyframes slideUp { from{opacity:0; transform:translateY(20px);} to{opacity:1; transform:translateY(0);} }
        .animate-slideInLeft { animation: slideInLeft .6s ease-out forwards; }
        .animate-slideInRight { animation: slideInRight .6s ease-out forwards; }
        .animate-fadeIn { animation: fadeIn .6s ease-out forwards; }
        .animate-slideUp { animation: slideUp .6s ease-out forwards; }
      `}</style>
    </main>
  )
}
