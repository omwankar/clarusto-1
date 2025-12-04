"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Users, Heart, Shield, Award, Target, CheckCircle, ArrowRight, Lightbulb } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function AboutPage() {
  const [visibleSections, setVisibleSections] = useState<{ [key: string]: boolean }>({})
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute("data-section")
            if (sectionId) {
              setVisibleSections((prev) => ({ ...prev, [sectionId]: true }))
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const values = [
    {
      icon: Shield,
      title: "Transparency & Integrity",
      description:
        "We operate with uncompromising ethics, fair sourcing practices, and honest communication. Every relationship is built on trust, accountability, and responsible decision-making across our global network.",
      color: "text-blue-400",
      bgColor: "bg-blue-900/50",
      borderColor: "border-blue-800",
    },
    {
      icon: Award,
      title: "Quality & Compliance",
      description:
        "Every product and process is aligned with strict international standards. Through rigorous checks, audits, and documentation, we ensure reliable, safe, and compliant sourcing for every shipment.",
      color: "text-emerald-400",
      bgColor: "bg-emerald-900/50",
      borderColor: "border-emerald-800",
    },
    {
      icon: Users,
      title: "Client Partnership",
      description:
        "We don’t just fulfill orders—we build long-term partnerships. Our team focuses on understanding each client’s industry, challenges, and timelines to deliver tailored, end-to-end procurement solutions.",
      color: "text-purple-400",
      bgColor: "bg-purple-900/50",
      borderColor: "border-purple-800",
    },
    {
      icon: Heart,
      title: "Operational Excellence & Innovation",
      description:
        "From supplier mapping to delivery, we continuously improve our systems, technology, and processes to keep supply chains resilient, efficient, and future-ready in a fast-changing global market.",
      color: "text-orange-400",
      bgColor: "bg-orange-900/50",
      borderColor: "border-orange-800",
    },
  ]

  const leadership = [
    {
      name: "Ramiah",
      role: "Managing Director, Clarusto Trade",
      bio: "Provides strategic direction for Clarusto Trade, combining market insight, risk management, and innovation to deliver trusted procurement and trading solutions worldwide.",
      image: "/john.png",
    },
    {
      name: "Palak",
      role: "Creative & Brand Lead",
      bio: "Leads design and brand communication, ensuring our global procurement and trading story is presented with clarity, consistency, and strong visual identity.",
      image: "/palak.png",
    },
    {
      name: "Padma",
      role: "HR & People Operations",
      bio: "Builds and supports a diverse, skilled team that powers Clarusto’s sourcing, logistics, and client delivery operations across multiple regions.",
      image: "/padma.png",
    },
    {
      name: "Sara Jain",
      role: "Business Development Executive",
      bio: "Develops long-term client relationships and unlocks new markets by aligning Clarusto’s sourcing capabilities with evolving customer needs.",
      image: "/sara.png",
    },
    {
      name: "Amelia Grace",
      role: "Business Development Executive",
      bio: "Focuses on creating value through strategic partnerships, helping businesses access reliable suppliers and competitive global procurement options.",
      image: "/ame.png",
    },
    {
      name: "Steffy Mathew",
      role: "Operations & Strategy Consultant",
      bio: "Advises on process optimization, supply-chain efficiency, and scalable operating models that support Clarusto’s international growth.",
      image: "/staff.png",
    },
    {
      name: "Dale",
      role: "Director of Operations",
      bio: "Oversees day-to-day execution across logistics, documentation, and delivery, ensuring every shipment is handled with precision and reliability.",
      image: "/dale.png",
    },
    {
      name: "Vikram",
      role: "Global Accounts & Sourcing",
      bio: "Connects clients to verified suppliers, manages key accounts, and coordinates complex procurement needs across multiple industries and regions.",
      image: "/vickrem.png",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
        <div className="absolute inset-0 opacity-30">
          <img
            src="/diverse-business-professionals-working-together-in.jpg"
            alt="Global trade and supply-chain collaboration"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 text-balance animate-blur-in">
              Global Trade, Strengthening <span className="text-blue-400">Supply</span>
            </h1>
            <p
              className="text-xl md:text-2xl text-gray-300 mb-12 text-balance animate-blur-in"
              style={{ animationDelay: "0.2s" }}
            >
              Clarusto Trade delivers seamless global procurement, sourcing, and supply-chain solutions—connecting
              businesses to trusted suppliers, compliant operations, and reliable logistics across worldwide markets.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section
        className="py-20 bg-gray-800"
        ref={(el) => {
          if (el) sectionRefs.current["story"] = el as HTMLDivElement
        }}
        data-section="story"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div
                className={`transition-all duration-1000 ${
                  visibleSections["story"] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                }`}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">About Clarusto Trade</h2>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  Clarusto is a global procurement and supply-chain solutions provider, supporting businesses across
                  diverse markets. We specialize in sourcing reliable products, coordinating logistics, and enabling
                  smooth end-to-end operations—from product identification to final delivery.
                </p>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  Through our international supplier network, we deliver dependable materials, competitive pricing, and
                  consistent quality standards. Our teams manage every requirement with precision, helping companies
                  strengthen their supply structures, reduce operational challenges, and expand confidently into new
                  territories.
                </p>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  We serve key sectors including Oil &amp; Gas, Construction, Fire &amp; Safety, IT &amp; Security,
                  HVAC, Mechanical, Electrical, Civil, Plumbing &amp; Water Systems, and Utilities—providing certified,
                  cross-industry solutions built for long-term growth.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400 mb-2">1K+</div>
                    <div className="text-gray-300">Clients Served</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-400 mb-2">2000+</div>
                    <div className="text-gray-300">Products Sourced</div>
                  </div>
                </div>
              </div>
              <div
                className={`relative transition-all duration-1000 ${
                  visibleSections["story"] ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                <img
                  src="1761214412584 (1).jpg"
                  alt="Clarusto Trade global operations"
                  className="w-full h-96 object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section
        className="py-20 bg-gray-900"
        ref={(el) => {
          if (el) sectionRefs.current["values"] = el as HTMLDivElement
        }}
        data-section="values"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-blur-in">Our Core Principles</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              Clarusto Trade combines global reach, industry expertise, and robust governance to deliver dependable,
              transparent, and efficient procurement solutions for every client we serve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div
                  key={index}
                  className={`transition-all duration-700 ${
                    visibleSections["values"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Card className="bg-gray-800 border-gray-700 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 h-full">
                    <CardHeader>
                      <div className="flex items-center space-x-4 mb-4">
                        <div className={`p-4 ${value.bgColor} ${value.borderColor} border rounded-2xl`}>
                          <IconComponent className={`h-8 w-8 ${value.color}`} />
                        </div>
                        <CardTitle className="text-2xl font-bold text-white">{value.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-300 text-base leading-relaxed">
                        {value.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section
        className="py-20 bg-gray-800"
        ref={(el) => {
          if (el) sectionRefs.current["leadership"] = el as HTMLDivElement
        }}
        data-section="leadership"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-blur-in">Leadership & Team</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Behind Clarusto Trade is a multidisciplinary team committed to efficient sourcing, dependable logistics,
              and long-term client success across global markets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  visibleSections["leadership"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <Card className="bg-gray-900 border-gray-700 text-center hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-2 h-full">
                  <CardHeader>
                    <img
                      src={leader.image || "/placeholder.svg"}
                      alt={`${leader.name} profile`}
                      className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-gray-600 hover:scale-110 transition-transform duration-300"
                    />
                    <CardTitle className="text-lg font-bold text-white">{leader.name}</CardTitle>
                    <CardDescription className="text-blue-400 font-medium text-sm">{leader.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-sm leading-relaxed">{leader.bio}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        className="py-20 bg-gray-800"
        ref={(el) => {
          if (el) sectionRefs.current["mission"] = el as HTMLDivElement
        }}
        data-section="mission"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <div
                className={`transition-all duration-700 ${
                  visibleSections["mission"] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                }`}
              >
                <Card className="bg-gray-900 border-gray-700 h-full hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-4 bg-blue-900/50 border border-blue-800 rounded-2xl">
                        <Target className="h-8 w-8 text-blue-400" />
                      </div>
                      <CardTitle className="text-3xl font-bold text-white">Our Mission</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                      To empower global businesses with reliable procurement and supply-chain solutions built on
                      transparency, efficiency, and trusted international partnerships—creating dependable sourcing
                      pathways that help organizations operate with clarity and confidence.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">
                          Deliver consistent quality, on-time fulfillment, and competitive value for every client.
                        </span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">
                          Strengthen supply-chain resilience through smart planning, coordination, and multi-market
                          reach.
                        </span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">
                          Support long-term business growth with scalable sourcing programs and end-to-end visibility.
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div
                className={`transition-all duration-700 ${
                  visibleSections["mission"] ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                <Card className="bg-gray-900 border-gray-700 h-full hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-4 bg-orange-900/50 border border-orange-800 rounded-2xl">
                        <Lightbulb className="h-8 w-8 text-orange-400" />
                      </div>
                      <CardTitle className="text-3xl font-bold text-white">Our Vision</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                      To build a globally connected, technology-enabled trading ecosystem that adapts to modern industry
                      needs—expanding capabilities, strengthening partnerships, and setting new standards for transparent
                      and efficient procurement.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">
                          Lead in integrated, data-driven sourcing and supply-chain solutions across key industries.
                        </span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">
                          Invest in digital tools—AI-driven supplier evaluation, real-time tracking, and smart dashboards
                          for better decision-making.
                        </span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-orange-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">
                          Grow through sustainable, ethical, and long-term partnerships with clients and suppliers
                          worldwide.
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 animate-blur-in">
              Partner with Clarusto Trade
            </h2>
            <p className="text-xl text-gray-300 mb-12 text-pretty">
              Whether you need strategic procurement support, global product sourcing, or resilient supply-chain
              solutions, our team is ready to design a model that fits your business and industry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6">
                  Talk to Our Team
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/sustainability">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                >
                  Explore Our Global Solutions
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
