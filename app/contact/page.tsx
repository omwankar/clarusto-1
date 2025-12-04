"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MapPin, Phone, Mail, Clock, Send, Building2, Globe, Users, CheckCircle, AlertCircle } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  })

  const [status, setStatus] = useState({ type: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e:any) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: "", message: "" })

    try {
      // EmailJS configuration - REPLACE THESE WITH YOUR ACTUAL VALUES
      const serviceId = "YOUR_SERVICE_ID"
      const templateId = "YOUR_TEMPLATE_ID"
      const publicKey = "YOUR_PUBLIC_KEY"

      // Prepare template parameters
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        company: formData.company || "Not provided",
        service: formData.service || "Not specified",
        message: formData.message,
        to_email: "info@clarusto.co.uk",
      }

      // Send email using EmailJS
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: templateParams,
        }),
      })

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Message sent successfully! We'll get back to you within 24 hours.",
        })

        // Reset form
        setFormData({
          name: "",
          email: "",
          company: "",
          service: "",
          message: "",
        })

        // Scroll to top to show success message
        window.scrollTo({ top: 0, behavior: "smooth" })
      } else {
        throw new Error("Failed to send message")
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Failed to send message. Please try again or contact us directly at info@clarusto.co.uk",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e:any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const offices = [
    {
      city: "Glasgow",
      country: "UK",
      address: "Suite 1/4, Park Lane House, 47 Broad Street, Glasgow ,G40 2QW",
      phone: "+44(0) 3300946908",
      email: "info@clarusto.com",
      timezone: "GMT",
    },
  ]

  const services = [
    "Logistics Solutions",
    "IT Solutions",
    "Trading Services",
    "Digital Transformation",
    "Supply Chain Optimization",
    "Other",
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Success/Error Message Banner */}
      {status.message && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4">
          <Alert
            className={
              status.type === "success"
                ? "bg-green-900/90 border-green-700 backdrop-blur-sm"
                : "bg-red-900/90 border-red-700 backdrop-blur-sm"
            }
          >
            {status.type === "success" ? (
              <CheckCircle className="h-4 w-4 text-green-400" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-400" />
            )}
            <AlertDescription className={status.type === "success" ? "text-green-200" : "text-red-200"}>
              {status.message}
            </AlertDescription>
          </Alert>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="1761214337938 (1).jpg"
            alt="Modern corporate office building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/70 to-gray-900/80" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 text-balance">
              Let's Build Something <span className="text-blue-400">Amazing</span> Together
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 text-balance">
              Ready to transform your business? Our global team of experts is here to help you succeed. Get in touch and
              let's start the conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="max-w-5xl w-full">
              <div className="grid lg:grid-cols-2 gap-12 items-start items-stretch">
                {/* Contact Form */}
                <Card className="bg-gray-900 border-gray-700 h-full flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-3xl font-bold text-white mb-2">Send Us a Message</CardTitle>
                    <CardDescription className="text-gray-300 text-lg">
                      Fill out the form below and we'll get back to you within 24 hours.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                            Full Name *
                          </label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                            placeholder="John Doe"
                            disabled={isSubmitting}
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                            Email Address *
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                            placeholder="john@company.com"
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                            Company Name
                          </label>
                          <Input
                            id="company"
                            name="company"
                            type="text"
                            value={formData.company}
                            onChange={handleChange}
                            className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                            placeholder="Your Company"
                            disabled={isSubmitting}
                          />
                        </div>
                        <div>
                          <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                            Service Interest
                          </label>
                          <select
                            id="service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={isSubmitting}
                          >
                            <option value="">Select a service</option>
                            {services.map((service) => (
                              <option key={service} value={service}>
                                {service}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                          Message *
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                          placeholder="Tell us about your project or how we can help..."
                          disabled={isSubmitting}
                        />
                      </div>
                      <Button
                        onClick={handleSubmit}
                        size="lg"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                        <Send className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <div className="space-y-8 h-full flex flex-col">
                  <Card className="bg-gray-900 border-gray-700 flex-1 flex flex-col">
                    <CardHeader>
                      <CardTitle className="text-2xl font-bold text-white mb-2">Get in Touch</CardTitle>
                      <CardDescription className="text-gray-300">
                        We're here to help you succeed. Reach out through any of these channels.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-blue-900/50 border border-blue-800 rounded-lg">
                          <Phone className="h-6 w-6 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1">Phone</h4>
                          <p className="text-gray-300">+44-3300946908</p>
                          <p className="text-gray-400 text-sm">Available 24/7 for urgent matters</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-blue-900/50 border border-blue-800 rounded-lg">
                          <Mail className="h-6 w-6 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1">Email</h4>
                          <p className="text-gray-300">info@clarusto.com</p>
                          <p className="text-gray-400 text-sm">We respond within 24 hours</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-blue-900/50 border border-blue-800 rounded-lg">
                          <Clock className="h-6 w-6 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1">Business Hours</h4>
                          <p className="text-gray-300">Monday - Friday: 9:00 AM - 6:00 PM</p>
                          <p className="text-gray-400 text-sm">All time zones covered globally</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Global Office</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Based in Glasgow, we provide local support with global expertise to help your business succeed.
            </p>
          </div>

          <div className="flex justify-center items-center py-12">
            {offices.map((office, index) => (
              <Card
                key={index}
                className="bg-gray-800 border-gray-700 hover:shadow-lg hover:shadow-blue-900/20 transition-all duration-300 w-full max-w-sm"
              >
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 bg-blue-900/50 border border-blue-800 rounded-lg">
                      <Building2 className="h-6 w-6 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-white">{office.city}</CardTitle>
                      <CardDescription className="text-gray-400">{office.country}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">{office.address}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    <a href={`tel:${office.phone}`} className="text-gray-300 text-sm hover:text-blue-400 transition-colors">
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    <a
                      href={`mailto:${office.email}`}
                      className="text-gray-300 text-sm hover:text-blue-400 transition-colors"
                    >
                      {office.email}
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    <p className="text-gray-300 text-sm">Timezone: {office.timezone}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}