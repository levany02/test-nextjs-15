"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setEmail("")
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Never Miss an Adventure</h2>
        <p className="text-lg mb-8 opacity-90 text-balance">
          Subscribe to receive our latest travel stories, tips, and hidden gems delivered to your inbox
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-primary-foreground/20 border-primary-foreground/30 placeholder:text-primary-foreground/60 text-primary-foreground"
          />
          <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground whitespace-nowrap">
            Subscribe
          </Button>
        </form>

        {isSubmitted && (
          <p className="mt-4 text-sm text-accent">✓ Thanks for subscribing! Check your email for a welcome gift.</p>
        )}
      </div>
    </section>
  )
}
