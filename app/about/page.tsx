"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { Gem, Users, Clock, Award } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"
import { useEffect, useState } from "react"

const timeline = [
  {
    year: "1985",
    title: "The Beginning",
    description: "Founded by Mr. Rajendra Mehta in Mumbai's Zaveri Bazaar with a small workshop and a big dream.",
  },
  {
    year: "1995",
    title: "First Flagship Store",
    description: "Opened our first flagship showroom, bringing traditional craftsmanship to a wider audience.",
  },
  {
    year: "2010",
    title: "National Recognition",
    description: "Received the National Award for Excellence in Traditional Jewelry Design.",
  },
  {
    year: "2020",
    title: "Digital Expansion",
    description: "Launched our online platform, making heritage jewelry accessible across India and beyond.",
  },
]

const values = [
  {
    icon: Gem,
    title: "Uncompromising Quality",
    description: "Every piece undergoes rigorous quality checks to ensure only the finest reaches our customers.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Building lasting relationships through personalized service and trust.",
  },
  {
    icon: Clock,
    title: "Timeless Tradition",
    description: "Preserving ancient techniques while embracing modern elegance.",
  },
  {
    icon: Award,
    title: "Ethical Sourcing",
    description: "Committed to responsible sourcing of gold and precious stones.",
  },
]

export default function AboutPage() {
  const [heroLoaded, setHeroLoaded] = useState(false)

  useEffect(() => {
    setHeroLoaded(true)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-navy relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-64 h-64 border border-gold rotate-45" />
          <div className="absolute bottom-10 right-10 w-48 h-48 border border-gold rotate-12" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <p 
            className={`text-gold text-sm font-medium tracking-[0.3em] uppercase mb-4 transition-all duration-1000 ${
              heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            Our Story
          </p>
          <h1 
            className={`font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-semibold mb-6 text-balance transition-all duration-1000 ${
              heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            Three Decades of Excellence
          </h1>
          <p 
            className={`text-cream/70 text-lg md:text-xl max-w-2xl mx-auto transition-all duration-1000 ${
              heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            A legacy built on passion, craftsmanship, and an unwavering commitment 
            to creating jewelry that tells your story.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-28 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection variant="fadeRight">
              <div className="relative aspect-[4/5] overflow-hidden group">
                <Image
                  src="/images/artisan.jpg"
                  alt="Master artisan crafting jewelry"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 border-2 border-gold/20 m-4 pointer-events-none" />
              </div>
            </AnimatedSection>
            <div>
              <AnimatedSection variant="fadeLeft">
                <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase mb-4">
                  Our Heritage
                </p>
              </AnimatedSection>
              <AnimatedSection variant="fadeLeft" delay={100}>
                <h2 className="font-serif text-3xl md:text-4xl text-navy font-semibold mb-6 text-balance">
                  Where Tradition Meets Artistry
                </h2>
              </AnimatedSection>
              <AnimatedSection variant="fadeLeft" delay={200}>
                <div className="space-y-6 text-navy/70 leading-relaxed">
                  <p>
                    In 1985, in the heart of Mumbai's legendary Zaveri Bazaar, Mr. Rajendra Mehta 
                    founded Mayakka Jewellers with a vision to preserve and celebrate India's rich
                    jewelry-making heritage.
                  </p>
                  <p>
                    What began as a small workshop with a handful of skilled artisans has grown 
                    into one of India's most respected jewelry houses. Through three generations, 
                    we have remained true to our founding principles: exceptional craftsmanship, 
                    authentic designs, and genuine customer relationships.
                  </p>
                  <p>
                    Today, our team of over 100 master artisans continues to create pieces that 
                    honor tradition while embracing contemporary aesthetics. Each creation from 
                    Mayakka Jewellers carries within it the passion, skill, and dedication of generations.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-28 bg-navy-light overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <AnimatedSection variant="fadeUp">
              <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-4">
                Our Values
              </p>
            </AnimatedSection>
            <AnimatedSection variant="fadeUp" delay={100}>
              <h2 className="font-serif text-3xl md:text-4xl text-cream font-semibold text-balance">
                The Principles That Guide Us
              </h2>
            </AnimatedSection>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} variant="fadeUp" delay={200 + index * 100}>
                <div className="text-center p-6 group cursor-default">
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6 transition-all duration-500 group-hover:bg-gold group-hover:scale-110 group-hover:rotate-12">
                    <value.icon className="w-7 h-7 text-gold transition-colors duration-500 group-hover:text-navy" />
                  </div>
                  <h3 className="font-serif text-xl text-cream font-semibold mb-3 transition-colors duration-300 group-hover:text-gold">
                    {value.title}
                  </h3>
                  <p className="text-cream/60 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-28 bg-cream overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <AnimatedSection variant="fadeUp">
              <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase mb-4">
                Our Journey
              </p>
            </AnimatedSection>
            <AnimatedSection variant="fadeUp" delay={100}>
              <h2 className="font-serif text-3xl md:text-4xl text-navy font-semibold text-balance">
                Milestones Along The Way
              </h2>
            </AnimatedSection>
          </div>
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <AnimatedSection key={item.year} variant="fadeUp" delay={200 + index * 150}>
                <div className="flex gap-8 items-start group cursor-default">
                  <div className="shrink-0 w-24">
                    <span className="font-serif text-2xl text-gold font-semibold transition-transform duration-300 inline-block group-hover:scale-110">
                      {item.year}
                    </span>
                  </div>
                  <div className="relative pb-12 border-l border-gold/30 pl-8">
                    <div className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-gold transition-all duration-300 group-hover:scale-150 group-hover:bg-gold-light" />
                    <h3 className="font-serif text-xl text-navy font-semibold mb-2 transition-colors duration-300 group-hover:text-gold">
                      {item.title}
                    </h3>
                    <p className="text-navy/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Section */}
      <section className="py-20 md:py-28 bg-navy overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <AnimatedSection variant="fadeRight">
                <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-4">
                  Visit Us
                </p>
              </AnimatedSection>
              <AnimatedSection variant="fadeRight" delay={100}>
                <h2 className="font-serif text-3xl md:text-4xl text-cream font-semibold mb-6 text-balance">
                  Experience Our Showroom
                </h2>
              </AnimatedSection>
              <AnimatedSection variant="fadeRight" delay={200}>
                <p className="text-cream/70 leading-relaxed mb-8">
                  Step into our flagship showroom and experience the world of Mayakka Jewellers.
                  Our knowledgeable consultants are ready to guide you through our collections 
                  and help you find the perfect piece for any occasion.
                </p>
              </AnimatedSection>
              <AnimatedSection variant="fadeRight" delay={300}>
                <div className="space-y-4 text-cream/70">
                  <p className="group"><strong className="text-gold">Address:</strong> <span className="transition-colors duration-300 group-hover:text-cream">123 Jewelers Lane, Zaveri Bazaar, Mumbai 400002</span></p>
                  <p className="group"><strong className="text-gold">Hours:</strong> <span className="transition-colors duration-300 group-hover:text-cream">Mon-Sat: 10:00 AM - 8:00 PM</span></p>
                  <p className="group"><strong className="text-gold">Phone:</strong> <span className="transition-colors duration-300 group-hover:text-cream">+91 98765 43210</span></p>
                </div>
              </AnimatedSection>
            </div>
            <AnimatedSection variant="fadeLeft" className="order-1 lg:order-2">
              <div className="relative aspect-[4/3] overflow-hidden group">
                <Image
                  src="/images/showroom.jpg"
                  alt="Mayakka Jewellers showroom"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gold/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
