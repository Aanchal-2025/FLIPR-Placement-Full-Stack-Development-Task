"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

interface Project {
  id: string
  name: string
  description: string
  image_url: string
}

const demoProjects: Project[] = [
  {
    id: "1",
    name: "Consultation",
    description: "Project Name, Location",
    image_url: "/real-estate-consultation.jpg",
  },
  {
    id: "2",
    name: "Design",
    description: "Project Name, Location",
    image_url: "/modern-house.png",
  },
  {
    id: "3",
    name: "Marketing & Design",
    description: "Project Name, Location",
    image_url: "/luxury-home-marketing.jpg",
  },
  {
    id: "4",
    name: "Consultation & Marketing",
    description: "Project Name, Location",
    image_url: "/real-estate-sold-sign.jpg",
  },
  {
    id: "5",
    name: "Consultation",
    description: "Project Name, Location",
    image_url: "/suburban-house-with-garden.png",
  },
  {
    id: "6",
    name: "Design",
    description: "Project Name, Location",
    image_url: "/home-interior-design.jpg",
  },
]

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>(demoProjects)

  useEffect(() => {
    // Try to fetch from API, fall back to demo data
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setProjects(data)
        }
      })
      .catch(() => {
        // Keep demo data on error
      })
  }, [])

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We know what buyers are looking for and suggest projects that will bring clients to your door.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[4/3] bg-gray-200 relative">
                <Image src={project.image_url || "/placeholder.svg"} alt={project.name} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-[#2563EB]">{project.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                <Button className="w-full bg-[#FF6B35] hover:bg-[#E55A2B]">READ MORE</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
