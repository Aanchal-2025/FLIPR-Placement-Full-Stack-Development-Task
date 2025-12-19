import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-gray-50 to-gray-100 py-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Consultation,
              <br />
              Design
              <br />& Marketing
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              We help you transform your real estate vision into reality with our comprehensive consultation, design,
              and marketing services.
            </p>
          </div>

          <div className="bg-[#5B6B8F] rounded-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-6 text-center">Get a Free Consultation</h2>
            <form className="space-y-4">
              <Input
                placeholder="Full Name"
                className="bg-transparent border-white/30 text-white placeholder:text-white/70"
              />
              <Input
                type="email"
                placeholder="Enter Email Address"
                className="bg-transparent border-white/30 text-white placeholder:text-white/70"
              />
              <Input
                placeholder="Mobile Number"
                className="bg-transparent border-white/30 text-white placeholder:text-white/70"
              />
              <Input
                placeholder="Area, City"
                className="bg-transparent border-white/30 text-white placeholder:text-white/70"
              />
              <Button className="w-full bg-[#FF6B35] hover:bg-[#E55A2B] text-white py-6 text-lg">
                Get Quick Quote
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
