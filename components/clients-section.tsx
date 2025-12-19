"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

interface Client {
  id: string
  name: string
  designation: string
  description: string
  image_url: string
}

const demoClients: Client[] = [
  {
    id: "1",
    name: "Rowhan Smith",
    designation: "CEO, Foreclosure",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    image_url: "/professional-businessman.png",
  },
  {
    id: "2",
    name: "Shipra Kayak",
    designation: "Brand Designer",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    image_url: "/professional-woman-designer.png",
  },
  {
    id: "3",
    name: "John Lepore",
    designation: "CEO, Foreclosure",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    image_url: "/business-executive-man.png",
  },
  {
    id: "4",
    name: "Marry Freeman",
    designation: "Marketing Manager at Muvi",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    image_url: "/professional-marketing-woman.png",
  },
  {
    id: "5",
    name: "Lucy",
    designation: "Sales Rep at Alibaba",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    image_url: "/professional-sales-woman.png",
  },
]

export function ClientsSection() {
  const [clients, setClients] = useState<Client[]>(demoClients)

  useEffect(() => {
    // Try to fetch from API, fall back to demo data
    fetch("/api/clients")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setClients(data)
        }
      })
      .catch(() => {
        // Keep demo data on error
      })
  }, [])

  return (
    <section id="testimonials" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Happy Clients</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it - hear what our satisfied clients have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {clients.map((client) => (
            <div key={client.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gray-200 mb-4 relative overflow-hidden">
                  <Image src={client.image_url || "/placeholder.svg"} alt={client.name} fill className="object-cover" />
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-4">{client.description}</p>
                <h4 className="font-bold text-[#2563EB]">{client.name}</h4>
                <p className="text-xs text-muted-foreground">{client.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
