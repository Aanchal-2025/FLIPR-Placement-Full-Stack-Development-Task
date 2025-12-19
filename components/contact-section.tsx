"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    city: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setMessage("Thank you! We will contact you soon.")
        setFormData({ fullName: "", email: "", mobileNumber: "", city: "" })
      } else {
        setMessage("Something went wrong. Please try again.")
      }
    } catch (error) {
      setMessage("Error submitting form. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-muted-foreground">Have a question or ready to start your project? We're here to help!</p>
          </div>

          <div className="bg-[#5B6B8F] rounded-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-6 text-center">Get a Free Consultation</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
                className="bg-transparent border-white/30 text-white placeholder:text-white/70"
              />
              <Input
                type="email"
                placeholder="Enter Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-transparent border-white/30 text-white placeholder:text-white/70"
              />
              <Input
                placeholder="Mobile Number"
                value={formData.mobileNumber}
                onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                required
                className="bg-transparent border-white/30 text-white placeholder:text-white/70"
              />
              <Input
                placeholder="Area, City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
                className="bg-transparent border-white/30 text-white placeholder:text-white/70"
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#FF6B35] hover:bg-[#E55A2B] text-white py-6 text-lg"
              >
                {isSubmitting ? "Submitting..." : "Get Quick Quote"}
              </Button>
              {message && <p className="text-center text-sm">{message}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
