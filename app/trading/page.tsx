import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import {
  Globe,
  TrendingUp,
  Shield,
  Users,
  CheckCircle,
  ArrowRight,
  Target,
  Building2,
  Truck,
  FileText,
  Search,
  Award,
  Zap,
} from "lucide-react"

export default function TradingPage() {
  const services = [
    {
      icon: Globe,
      title: "International & General Trading",
      description:
        "Seamless trading activities across international and domestic markets with access to diverse global suppliers.",
      features: [
        "Global supplier network",
        "End-to-end trade operations",
        "Cost-efficient sourcing",
        "Flexible trading solutions",
      ],
    },
    {
      icon: Search,
      title: "Product Sourcing",
      description:
        "Extensive network of verified manufacturers with in-depth supplier evaluations and quality control.",
      features: ["Factory audits", "Quality certifications", "Technical compatibility", "Regional compliance"],
    },
    {
      icon: Truck,
      title: "Supply Chain Management",
      description:
        "Optimized movement, storage, and coordination of goods across international networks with full visibility.",
      features: ["Warehousing solutions", "Customs clearance", "Real-time tracking", "Inventory management"],
    },
    {
      icon: FileText,
      title: "Documentation & Compliance",
      description: "Complete documentation management and regulatory compliance across all jurisdictions.",
      features: ["Import/export licenses", "Certificates of origin", "MSDS sheets", "Regulatory compliance"],
    },
    {
      icon: Building2,
      title: "Procurement Services",
      description: "Strategic procurement solutions with vendor management and cost optimization.",
      features: ["Vendor evaluation", "Contract negotiation", "Cost analysis", "Risk management"],
    },
  ]

  const markets = [
    { region: "Oil & Gas", countries: "Upstream, Midstream, Downstream", focus: "API, ANSI, ISO Standards" },
    { region: "Construction", countries: "Residential, Commercial, Industrial", focus: "Building Standards & Codes" },
    { region: "Fire & Safety", countries: "Industrial, Commercial, Residential", focus: "NFPA, UL, CE Standards" },
    {
      region: "IT & Security",
      countries: "Infrastructure, Cybersecurity, Access Control",
      focus: "Digital Transformation",
    },
  ]

  const benefits = [
    { metric: "2021", description: "Founded with vision" },
    { metric: "4", description: "Core industries served" },
    { metric: "Global", description: "Supplier network" },
    { metric: "24/7", description: "Support & tracking" },
  ]

  const strategicClients = ["Walmart", "Amazon", "Alibaba", "Panasonic", "Unilever", "Foxconn"]

  const competencies = [
    {
      icon: Target,
      title: "Strategic Global Sourcing",
      description:
        "Pioneering integrated trading and procurement solutions with strong supplier relationships and industry-specific expertise.",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description:
        "Rigorous supplier evaluations, factory audits, and compliance with international standards across all industries.",
    },
    {
      icon: Zap,
      title: "Operational Excellence",
      description:
        "Advanced cloud-based SCM platforms, ERP integration, and real-time visibility across global operations.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
        <div className="absolute inset-0 opacity-30">
          <img
            src="/global-trading-floor-with-world-map-shipping-conta.jpg"
            alt="Global trading operations"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-8">
              <div className="p-4 bg-red-900/50 border border-red-800 rounded-2xl mr-4">
                <Globe className="h-16 w-16 text-red-400" />
              </div>
              <div className="text-left">
                <h1 className="text-5xl md:text-7xl font-bold text-white">Clarusto Trading</h1>
                <div className="w-32 h-2 bg-red-400 mt-2 rounded-full"></div>
              </div>
            </div>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 text-balance">
              Bridging markets with trusted sourcing and seamless trade. We deliver reliable materials & solutions to
              keep industries moving forward with integrity, transparency, and excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-8 py-6 bg-red-500 hover:bg-red-600 text-white">
                  Partner With Us Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-red-400 mb-2">{benefit.metric}</div>
                <div className="text-gray-300">{benefit.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Corporate Philosophy</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Continuing to lead with Innovation in Global Supply Solutions
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-6">Built on Trust & Excellence</h3>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  Built on the belief that trade is more than transactions, West Ford Global Trade was founded with a
                  vision to simplify, strengthen, and elevate the way materials move across the world. Since our
                  establishment in September 2021, we have remained deeply committed to refining the process of
                  connecting manufacturers with buyers.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Our commitment is rooted in precision, trust, and long-term value. We embrace change, champion
                  transparency, and drive performance at every stage with the goal of becoming a globally trusted name
                  in trade.
                </p>
              </div>
              <div className="relative">
                <img
                  src="/modern-business-team-collaboration-in-office-with-.jpg"
                  alt="Business collaboration"
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Core Competencies</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">Driving Growth Through Smart Global Sourcing</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {competencies.map((competency, index) => {
              const IconComponent = competency.icon
              return (
                <Card key={index} className="bg-gray-900 border-gray-700 hover:shadow-xl transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="p-4 bg-red-900/50 border border-red-800 rounded-2xl mx-auto mb-4 w-fit">
                      <IconComponent className="h-8 w-8 text-red-400" />
                    </div>
                    <CardTitle className="text-xl font-bold text-white">{competency.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-center leading-relaxed">{competency.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive procurement and supply chain solutions designed for modern industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <Card
                  key={index}
                  className="bg-gray-800 border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-4 bg-red-900/50 border border-red-800 rounded-2xl">
                        <IconComponent className="h-8 w-8 text-red-400" />
                      </div>
                      <CardTitle className="text-2xl font-bold text-white">{service.title}</CardTitle>
                    </div>
                   
                  </CardHeader>
               
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Industries We <span className="text-red-400">Serve</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Specialized sourcing and supply solutions across vital industries where quality and compliance are
              paramount.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {markets.map((market, index) => (
              <Card key={index} className="bg-gray-900 border-gray-700 hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <Building2 className="h-6 w-6 text-red-400" />
                    <CardTitle className="text-xl font-bold text-white">{market.region}</CardTitle>
                  </div>
                  <CardDescription className="text-gray-300">{market.countries}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-red-400 font-medium text-sm">{market.focus}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Strategic <span className="text-red-400">Clients</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Trusted by global leaders who demand the highest standards of quality, efficiency, and performance.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-4xl mx-auto">
            {strategicClients.map((client, index) => (
              <div key={index} className="text-center">
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                  <div className="text-lg font-semibold text-white">{client}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Why Clients <span className="text-red-400">Choose Us</span>
                </h2>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  With a foundation built on a customer-first mindset, West Ford delivers value through responsive
                  service, transparency, and an end-to-end supply chain system.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="h-6 w-6 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Global Reach</h4>
                      <p className="text-gray-300">
                        Efficient documentation and compliance handling across all jurisdictions
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="h-6 w-6 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Certified Manufacturers</h4>
                      <p className="text-gray-300">
                        Ability to source critical materials from verified, quality-focused suppliers
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="h-6 w-6 text-red-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Reliable Solutions</h4>
                      <p className="text-gray-300">
                        Timely, dependable, and high-quality trade solutions project after project
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/licensed-image.jpeg"
                  alt="Modern warehouse operations"
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to Partner With Us?</h2>
            <p className="text-xl text-gray-300 mb-12 text-pretty">
              Let our global sourcing experts help you access reliable materials and solutions that keep your industry
              moving forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <Button size="lg" className="bg-red-500 hover:bg-red-600 text-white text-lg px-8 py-6">
                  Start Your Partnership
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
                >
                  Learn About Our Values
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
