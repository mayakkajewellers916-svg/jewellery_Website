"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    text: "The bridal set I purchased for my daughter's wedding was absolutely stunning. The craftsmanship and attention to detail exceeded all expectations. Mayakka Jewellers made her special day even more memorable.",
    rating: 5,
  },
  {
    name: "Anjali Mehta",
    location: "Delhi",
    text: "I've been a loyal customer for over 15 years. The quality and designs are consistently exceptional. Their kundan collection is truly one of a kind.",
    rating: 5,
  },
  {
    name: "Lakshmi Iyer",
    location: "Chennai",
    text: "The temple jewelry collection is authentic and beautiful. The team was incredibly helpful in customizing pieces for our family temple ceremony. Highly recommend!",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState<"left" | "right">("right")

  const goTo = useCallback((index: number, dir: "left" | "right") => {
    if (isAnimating) return
    setDirection(dir)
    setIsAnimating(true)
    setTimeout(() => {
      setCurrent(index)
      setIsAnimating(false)
    }, 300)
  }, [isAnimating])

  const next = useCallback(() => goTo((current + 1) % testimonials.length, "right"), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + testimonials.length) % testimonials.length, "left"), [current, goTo])

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="py-24 md:py-32 bg-navy overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection variant="fadeUp">
            <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-4">
              Testimonials
            </p>
          </AnimatedSection>
          <AnimatedSection variant="fadeUp" delay={100}>
            <h2 className="font-serif text-3xl md:text-4xl text-cream font-semibold text-balance">
              What Our Customers Say
            </h2>
          </AnimatedSection>
        </div>

        {/* Testimonial Card */}
        <AnimatedSection variant="scale" delay={200}>
          <div className="relative">
            <div className="bg-navy-light border border-gold/20 p-8 md:p-12 relative overflow-hidden">
              {/* Animated Quote Mark */}
              <div className="absolute top-4 left-4 text-6xl text-gold/10 font-serif leading-none animate-pulse">
                "
              </div>

              <div 
                className={`transition-all duration-300 ${
                  isAnimating 
                    ? direction === "right" 
                      ? "opacity-0 -translate-x-8" 
                      : "opacity-0 translate-x-8"
                    : "opacity-100 translate-x-0"
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 justify-center mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-5 h-5 fill-gold text-gold transition-transform duration-300 hover:scale-125" 
                      style={{ animationDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-cream/80 text-lg md:text-xl text-center leading-relaxed mb-8 font-serif italic">
                  "{testimonials[current].text}"
                </blockquote>

                {/* Author */}
                <div className="text-center">
                  <p className="text-cream font-medium">{testimonials[current].name}</p>
                  <p className="text-cream/50 text-sm">{testimonials[current].location}</p>
                </div>
              </div>

              {/* Decorative corners */}
              <span className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold/30" />
              <span className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold/30" />
              <span className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold/30" />
              <span className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold/30" />
            </div>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                type="button"
                onClick={prev}
                className="group w-12 h-12 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:border-gold transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:text-navy" />
              </button>
              <button
                type="button"
                onClick={next}
                className="group w-12 h-12 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:border-gold transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-navy" />
              </button>
            </div>

            {/* Dots with Progress */}
            <div className="flex justify-center gap-3 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goTo(index, index > current ? "right" : "left")}
                  className="relative w-8 h-1 bg-gold/30 overflow-hidden transition-all duration-300 hover:bg-gold/50"
                  aria-label={`Go to testimonial ${index + 1}`}
                >
                  <span 
                    className={`absolute inset-0 bg-gold transition-transform duration-300 origin-left ${
                      index === current ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
