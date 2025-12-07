"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-2xl text-primary">
            wanderlust
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="#destinations" className="text-foreground hover:text-primary transition">
              Destinations
            </Link>
            <Link href="#stories" className="text-foreground hover:text-primary transition">
              Stories
            </Link>
            <Link href="#about" className="text-foreground hover:text-primary transition">
              About
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground hover:text-primary transition"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/" className="text-foreground hover:text-primary transition block">
              Home
            </Link>
            <Link href="#destinations" className="text-foreground hover:text-primary transition block">
              Destinations
            </Link>
            <Link href="#stories" className="text-foreground hover:text-primary transition block">
              Stories
            </Link>
            <Link href="#about" className="text-foreground hover:text-primary transition block">
              About
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
