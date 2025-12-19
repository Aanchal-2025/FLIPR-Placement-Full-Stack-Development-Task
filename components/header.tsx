import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-[#2563EB] text-white py-4 px-6 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center">
            <span className="text-[#2563EB] font-bold text-xl">R</span>
          </div>
          <span className="font-bold text-xl">Real Hub</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#home" className="hover:text-white/80 transition-colors">
            Home
          </Link>
          <Link href="#services" className="hover:text-white/80 transition-colors">
            Services
          </Link>
          <Link href="#projects" className="hover:text-white/80 transition-colors">
            Projects
          </Link>
          <Link href="#testimonials" className="hover:text-white/80 transition-colors">
            Testimonials
          </Link>
          <Link href="#contact" className="hover:text-white/80 transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <input
            type="email"
            placeholder="Enter Email Address"
            className="hidden lg:block px-4 py-2 rounded-md text-gray-900 w-64"
          />
          <Button className="bg-[#FF6B35] hover:bg-[#E55A2B] text-white">Subscribe</Button>
        </div>
      </div>
    </header>
  )
}
