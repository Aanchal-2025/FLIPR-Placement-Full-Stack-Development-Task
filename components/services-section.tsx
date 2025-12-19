import { Home, Paintbrush, Megaphone } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Home,
      title: "Potential ROI",
      description:
        "Maximize your returns with strategic property investments and market insights tailored to your goals.",
    },
    {
      icon: Paintbrush,
      title: "Design",
      description:
        "Transform spaces with innovative design solutions that blend aesthetics with functionality perfectly.",
    },
    {
      icon: Megaphone,
      title: "Marketing",
      description:
        "Reach the right audience with targeted marketing strategies that showcase your properties effectively.",
    },
  ]

  return (
    <section id="services" className="py-20 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We combine expertise, innovation, and dedication to deliver exceptional results for every project.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <service.icon className="w-8 h-8 text-[#2563EB]" />
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
