"use client"

import React from "react"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from "framer-motion"
import { MagneticButton } from "@/components/ui/magnetic-button"

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentText, setCurrentText] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const springConfig = { stiffness: 100, damping: 30 }
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, 300]), springConfig)
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1])

  const rotatingTexts = [
    "Crafted with Love",
    "Designed for Eternity",
    "Born from Tradition"
  ]

  useEffect(() => {
    setIsLoaded(true)
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % rotatingTexts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    mouseX.set((clientX - innerWidth / 2) / 25)
    mouseY.set((clientY - innerHeight / 2) / 25)
  }

  const smoothMouseX = useSpring(mouseX, springConfig)
  const smoothMouseY = useSpring(mouseY, springConfig)

  return (
    <motion.section 
      ref={containerRef}
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{ opacity }}
    >
      {/* Parallax Background Image */}
      <motion.div 
        className="absolute inset-0"
        style={{ 
          y,
          scale,
          x: smoothMouseX,
        }}
      >
        <Image
          src="/images/hero-jewelry.jpg"
          alt="Exquisite Indian bridal jewelry set"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
      </motion.div>

      {/* Animated Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />

      {/* Animated Gold Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isLoaded && [...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/40 rounded-full"
            initial={{
              x: `${Math.random() * 100}%`,
              y: `${Math.random() * 100}%`,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              y: [null, `${Math.random() * -30 - 10}%`],
              x: [null, `${Math.random() * 20 - 10 + parseFloat(`${Math.random() * 100}`)}%`],
              opacity: [0, 0.8, 0],
              scale: [0, Math.random() * 1.5 + 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          {/* Tagline with stagger */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="overflow-hidden"
          >
            <motion.p 
              className="text-gold text-xs sm:text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-4 sm:mb-6 flex items-center gap-3"
            >
              <motion.span 
                className="w-8 sm:w-12 h-px bg-gold"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
              <span className="relative">
                Heritage Craftsmanship
                <motion.span
                  className="absolute inset-0 bg-gold/20"
                  initial={{ x: 0 }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                />
              </span>
            </motion.p>
          </motion.div>

          {/* Main Heading */}
          <div className="overflow-hidden mb-4 sm:mb-6">
            <motion.h1 
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-cream font-semibold leading-[1.1]"
              initial={{ y: 100 }}
              animate={isLoaded ? { y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
            >
              <span className="block text-balance">Timeless Elegance,</span>
            </motion.h1>
          </div>

          {/* Rotating Text */}
          <div className="h-12 sm:h-16 md:h-20 lg:h-24 overflow-hidden mb-6 sm:mb-8">
            <AnimatePresence mode="wait">
              <motion.h2
                key={currentText}
                className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-gold font-semibold relative"
                initial={{ y: 80, opacity: 0, rotateX: -45 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -80, opacity: 0, rotateX: 45 }}
                transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              >
                {rotatingTexts[currentText]}
                <motion.span 
                  className="absolute -bottom-2 left-0 h-[2px] bg-gradient-to-r from-gold via-gold-light to-transparent"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Description */}
          <motion.p 
            className="text-cream/70 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-10 max-w-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Discover our exquisite collection of handcrafted Indian jewelry, 
            where tradition meets contemporary elegance.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <MagneticButton strength={0.2}>
              <Link
                href="/collection"
                className="group relative inline-flex items-center justify-center gap-2 bg-gold text-navy px-6 sm:px-8 py-3 sm:py-4 font-medium tracking-wider uppercase text-xs sm:text-sm overflow-hidden"
              >
                <motion.span 
                  className="absolute inset-0 bg-cream"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Explore Collection
                  <motion.span
                    className="inline-block"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </span>
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.2}>
              <Link
                href="/about"
                className="group relative inline-flex items-center justify-center gap-2 border border-gold/50 text-gold px-6 sm:px-8 py-3 sm:py-4 font-medium tracking-wider uppercase text-xs sm:text-sm overflow-hidden"
              >
                <motion.span 
                  className="absolute inset-0 bg-gold/10"
                  initial={{ y: "100%" }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10">Our Story</span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Decorative Corner Elements */}
      <motion.div 
        className="absolute top-20 sm:top-24 left-4 sm:left-6 w-16 sm:w-24 h-16 sm:h-24 border-l border-t border-gold/20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <motion.div
          className="absolute top-0 left-0 w-2 h-2 bg-gold"
          animate={{ 
            opacity: [1, 0.3, 1],
            scale: [1, 0.8, 1]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      <motion.div 
        className="absolute bottom-20 sm:bottom-24 right-4 sm:right-6 w-16 sm:w-24 h-16 sm:h-24 border-r border-b border-gold/20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <motion.div
          className="absolute bottom-0 right-0 w-2 h-2 bg-gold"
          animate={{ 
            opacity: [1, 0.3, 1],
            scale: [1, 0.8, 1]
          }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <motion.span 
          className="text-cream/50 text-[10px] sm:text-xs tracking-widest uppercase"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Scroll to Discover
        </motion.span>
        <motion.div 
          className="w-6 h-10 border border-gold/30 rounded-full flex justify-center pt-2"
          whileHover={{ borderColor: "rgba(212, 175, 55, 0.6)" }}
        >
          <motion.div
            className="w-1 h-2 bg-gold rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* Side text */}
      <motion.div
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4"
        initial={{ opacity: 0, x: 20 }}
        animate={isLoaded ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
        <span className="text-cream/40 text-xs tracking-widest uppercase [writing-mode:vertical-rl] rotate-180">
          Est. 1985
        </span>
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
      </motion.div>
    </motion.section>
  )
}
