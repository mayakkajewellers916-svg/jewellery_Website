"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"

const categories = [
  {
    name: "Necklaces",
    description: "Elegant statement pieces for every occasion",
    image: "/images/necklace.jpg",
  },
  {
    name: "Earrings",
    description: "From traditional jhumkas to modern studs",
    image: "/images/earrings.jpg",
  },
  {
    name: "Bangles",
    description: "Timeless bangles and kadas",
    image: "/images/bangles.jpg",
  },
]

export function FeaturedCollection() {
  return (
    <section className="py-24 md:py-32 bg-navy-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <AnimatedSection variant="fadeUp">
            <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-4">
              Our Collections
            </p>
          </AnimatedSection>
          <AnimatedSection variant="fadeUp" delay={100}>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream font-semibold mb-6 text-balance">
              Explore Our Finest Creations
            </h2>
          </AnimatedSection>
          <AnimatedSection variant="fadeUp" delay={200}>
            <p className="text-cream/60 text-lg max-w-2xl mx-auto">
              Each piece in our collection is meticulously handcrafted by master artisans, 
              carrying forward centuries of Indian jewelry-making tradition.
            </p>
          </AnimatedSection>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <AnimatedSection key={category.name} variant="fadeUp" delay={300 + index * 150}>
              <Link
                href="/collection"
                className="group relative overflow-hidden aspect-[3/4] bg-muted block"
              >
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent transition-opacity duration-500 group-hover:opacity-80" />
                
                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <h3 className="font-serif text-2xl md:text-3xl text-cream font-semibold mb-2 transition-transform duration-500 group-hover:-translate-y-1">
                    {category.name}
                  </h3>
                  <p className="text-cream/70 text-sm mb-4 transition-all duration-500 opacity-70 group-hover:opacity-100">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-gold text-sm font-medium tracking-wider uppercase transition-all duration-300 group-hover:gap-4">
                    View Collection
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
                  </span>
                </div>

                {/* Border Animation */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/30 transition-all duration-500 m-4" />
              </Link>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection variant="fadeUp" delay={700} className="text-center mt-12">
          <Link
            href="/collection"
            className="group inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium tracking-wider uppercase"
          >
            View All Collections
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
