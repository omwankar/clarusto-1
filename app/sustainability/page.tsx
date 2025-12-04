import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Leaf, Zap, Recycle, Target, TrendingDown, CheckCircle, ArrowRight, Globe, Award, Users } from "lucide-react"

export default function SustainabilityPage() {
  const commitments = [
    {
      icon: Target,
      title: "Net-Zero Emissions by 2030",
      description:
        "We're committed to achieving net-zero carbon emissions across all our operations by 2030, six years ahead of the Paris Agreement timeline.",
      progress: "75%",
      color: "text-green-400",
      bgColor: "bg-green-900/50",
      borderColor: "border-green-800",
    },
    {
      icon: Recycle,
      title: "Circular Economy Practices",
      description:
        "Implementing circular economy principles across our supply chains to minimize waste and maximize resource efficiency.",
      progress: "60%",
      color: "text-blue-400",
      bgColor: "bg-blue-900/50",
      borderColor: "border-blue-800",
    },
    {
      icon: Zap,
      title: "100% Renewable Energy",
      description:
        "Transitioning all our facilities and operations to renewable energy sources, with 85% already completed.",
      progress: "85%",
      color: "text-yellow-400",
      bgColor: "bg-yellow-900/50",
      borderColor: "border-yellow-800",
    },
    {
      icon: Users,
      title: "Sustainable Supply Chains",
      description:
        "Working with partners who share our commitment to environmental responsibility and ethical business practices.",
      progress: "70%",
      color: "text-purple-400",
      bgColor: "bg-purple-900/50",
      borderColor: "border-purple-800",
    },
  ]

  const initiatives = [
    {
      title: "Carbon-Neutral Logistics",
      description: "Electric vehicle fleets and optimized routing reduce transportation emissions by 40%",
      impact: "40% reduction in transport emissions",
    },
    {
      title: "Green Data Centers",
      description: "Energy-efficient servers and cooling systems powered by renewable energy",
      impact: "60% reduction in IT energy consumption",
    },
    {
      title: "Sustainable Trading",
      description: "Prioritizing partnerships with environmentally responsible suppliers and manufacturers",
      impact: "500+ verified sustainable partners",
    },
    {
      title: "Waste Reduction",
      description: "Zero-waste-to-landfill policy across all facilities with comprehensive recycling programs",
      impact: "95% waste diversion from landfills",
    },
  ]

  const milestones = [
    { year: "2018", achievement: "Achieved carbon-neutral operations" },
    { year: "2020", achievement: "Launched renewable energy transition program" },
    { year: "2022", achievement: "Implemented circular economy practices" },
    { year: "2023", achievement: "Reached 85% renewable energy usage" },
    { year: "2024", achievement: "Launched zero-waste initiative" },
    { year: "2030", achievement: "Target: Net-zero emissions (Goal)" },
  ]

  const stats = [
    { number: "75%", label: "Progress to Net-Zero", icon: TrendingDown },
    { number: "85%", label: "Renewable Energy", icon: Zap },
    { number: "40%", label: "Emissions Reduction", icon: Leaf },
    { number: "95%", label: "Waste Diverted", icon: Recycle },
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900/20 via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-30">
          <img
            src="/interconnected-business-network-with-logistics-tec.jpg"
            alt="Sustainable business operations"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 inline-flex items-center px-4 py-2 rounded-full bg-green-900/50 text-green-300 font-medium border border-green-800">
              🌱 Leading the way to a sustainable future
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 text-balance">
              Our <span className="text-green-400">Zero Carbon</span> Commitment
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 text-balance">
              At Clarusto Group, sustainability isn't just a goal—it's the foundation of everything we do. We're
              pioneering the transformation toward a zero-carbon, circular economy future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-8 py-6 bg-green-600 hover:bg-green-700 text-white">
                  Join Our Mission
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-green-900/50 rounded-full w-fit border border-green-800">
                    <IconComponent className="h-8 w-8 text-green-400" />
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-300">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Commitments */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Environmental Commitments</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              We've set ambitious targets and are taking concrete action to create a more sustainable future for
              generations to come.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {commitments.map((commitment, index) => {
              const IconComponent = commitment.icon
              return (
                <Card
                  key={index}
                  className="bg-gray-800 border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`p-4 ${commitment.bgColor} ${commitment.borderColor} border rounded-2xl`}>
                        <IconComponent className={`h-8 w-8 ${commitment.color}`} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl font-bold text-white mb-2">{commitment.title}</CardTitle>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full bg-gradient-to-r from-${commitment.color.split("-")[1]}-400 to-${commitment.color.split("-")[1]}-600`}
                            style={{ width: commitment.progress }}
                          ></div>
                        </div>
                        <div className="text-sm text-gray-400 mt-1">{commitment.progress} complete</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-300 text-base leading-relaxed">
                      {commitment.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sustainability Initiatives */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Sustainability in <span className="text-green-400">Action</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Concrete initiatives across all our divisions that are making a measurable impact on our environmental
              footprint.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {initiatives.map((initiative, index) => (
              <Card key={index} className="bg-gray-900 border-gray-700 hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white mb-2">{initiative.title}</CardTitle>
                  <CardDescription className="text-gray-300 leading-relaxed">{initiative.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                    <span className="text-green-400 font-medium">{initiative.impact}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Sustainability Journey</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From our first carbon-neutral milestone to our ambitious 2030 net-zero target, see how we're progressing
              toward a sustainable future.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-blue-400 to-green-600"></div>

              <div className="space-y-8">
                {milestones.map((milestone, index) => {
                  const isGoal = milestone.year === "2030"
                  return (
                    <div key={index} className="relative flex items-center">
                      <div
                        className={`absolute left-6 w-4 h-4 rounded-full border-4 border-gray-900 ${
                          isGoal ? "bg-green-600 animate-pulse" : "bg-green-400"
                        }`}
                      ></div>
                      <div
                        className={`ml-16 border rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 ${
                          isGoal ? "bg-green-900/20 border-green-700" : "bg-gray-800 border-gray-700"
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className={`text-2xl font-bold ${isGoal ? "text-green-400" : "text-green-400"}`}>
                            {milestone.year}
                          </div>
                          <div className="text-gray-300">{milestone.achievement}</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Impact */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Global <span className="text-green-400">Impact</span>
                </h2>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  Our sustainability efforts extend beyond our own operations. We're working with partners, clients, and
                  communities worldwide to create a multiplier effect that drives systemic change.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Globe className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Global Partnerships</h4>
                      <p className="text-gray-300">Collaborating with 500+ sustainable suppliers worldwide</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Award className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Industry Leadership</h4>
                      <p className="text-gray-300">Setting new standards for sustainable business practices</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Users className="h-6 w-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Community Impact</h4>
                      <p className="text-gray-300">Supporting local environmental initiatives in 50+ countries</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/modern-office-building.jpg"
                  alt="Sustainable business operations"
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-gray-900/80 backdrop-blur rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Our Green Headquarters</h4>
                    <p className="text-gray-300 text-sm">
                      LEED Platinum certified building powered by 100% renewable energy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Join the <span className="text-green-400">Sustainable</span> Revolution
            </h2>
            <p className="text-xl text-gray-300 mb-12 text-pretty">
              Partner with us to build a more sustainable future. Together, we can create lasting positive impact for
              our planet and future generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6">
                  Partner with Us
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
