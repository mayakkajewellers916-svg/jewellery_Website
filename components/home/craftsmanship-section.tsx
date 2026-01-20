"use client"

import { Sparkles, Shield, Award, Heart } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useEffect, useState } from "react"

const features = [
  {
    icon: Sparkles,
    title: "Handcrafted Excellence",
    description: "Every piece is meticulously crafted by our master artisans with decades of experience.",
  },
  {
    icon: Shield,
    title: "Certified Purity",
    description: "All our gold jewelry comes with BIS hallmark certification guaranteeing purity.",
  },
  {
    icon: Award,
    title: "Heritage Design",
    description: "Traditional designs passed down through generations, reimagined for modern elegance.",
  },
  {
    icon: Heart,
    title: "Lifetime Service",
    description: "Complimentary cleaning, polishing, and repair services for all our creations.",
  },
]

const stats = [
  { number: 35, suffix: "+", label: "Years of Excellence" },
  { number: 50, suffix: "K+", label: "Happy Customers" },
  { number: 100, suffix: "+", label: "Master Artisans" },
  { number: 10, suffix: "K+", label: "Unique Designs" },
]

function CountUpNumber({ target, suffix, isInView }: { target: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, target])

  return <span>{count}{suffix}</span>
}

export function CraftsmanshipSection() {
  const { ref: statsRef, isInView: statsInView } = useScrollAnimation({ threshold: 0.3 })

  return (
    <section className="py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <AnimatedSection variant="fadeRight">
              <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase mb-4">
                Why Choose Us
              </p>
            </AnimatedSection>
            <AnimatedSection variant="fadeRight" delay={100}>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-navy font-semibold mb-6 text-balance">
                Craftsmanship That Speaks Generations
              </h2>
            </AnimatedSection>
            <AnimatedSection variant="fadeRight" delay={200}>
              <p className="text-navy/70 text-lg leading-relaxed mb-8">
                For over three decades, Mayakka Jewellers has been the trusted name for
                families seeking authentic Indian jewelry. Our commitment to quality, 
                tradition, and customer satisfaction sets us apart.
              </p>
            </AnimatedSection>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <AnimatedSection key={feature.title} variant="fadeUp" delay={300 + index * 100}>
                  <div className="group flex gap-4 cursor-default">
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center transition-all duration-500 group-hover:bg-gold group-hover:scale-110 group-hover:rotate-12">
                        <feature.icon className="w-5 h-5 text-gold transition-colors duration-500 group-hover:text-navy" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-medium text-navy mb-1 transition-colors duration-300 group-hover:text-gold">{feature.title}</h3>
                      <p className="text-navy/60 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Stats */}
          <AnimatedSection variant="fadeLeft" delay={200}>
            <div ref={statsRef} className="bg-navy p-10 md:p-12 lg:p-16 relative overflow-hidden">
              {/* Decorative Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-32 h-32 border border-gold transform -translate-x-1/2 -translate-y-1/2 rotate-45" />
                <div className="absolute bottom-0 right-0 w-48 h-48 border border-gold transform translate-x-1/4 translate-y-1/4 rotate-45" />
              </div>

              <div className="grid grid-cols-2 gap-8 md:gap-12 relative z-10">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label} 
                    className="text-center group cursor-default"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <p className="font-serif text-4xl md:text-5xl text-gold font-semibold mb-2 transition-transform duration-300 group-hover:scale-110">
                      <CountUpNumber target={stat.number} suffix={stat.suffix} isInView={statsInView} />
                    </p>
                    <p className="text-cream/60 text-sm tracking-wider uppercase transition-colors duration-300 group-hover:text-cream">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Animated Border */}
              <div className="absolute inset-4 border border-gold/20 pointer-events-none">
                <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold transform -translate-x-px -translate-y-px" />
                <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold transform translate-x-px -translate-y-px" />
                <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold transform -translate-x-px translate-y-px" />
                <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold transform translate-x-px translate-y-px" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
