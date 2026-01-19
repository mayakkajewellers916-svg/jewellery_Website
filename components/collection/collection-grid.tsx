"use client"

import Image from "next/image"
import { useState } from "react"
import { Eye, Heart, ShoppingBag } from "lucide-react"
import { AnimatedSection } from "@/components/ui/animated-section"

const products = [
  {
    id: 1,
    name: "Royal Kundan Bridal Set",
    category: "Bridal Sets",
    price: "₹4,85,000",
    image: "/images/collection/bridal-set.jpg",
    isNew: true,
  },
  {
    id: 2,
    name: "Heritage Kundan Necklace",
    category: "Necklaces",
    price: "₹2,45,000",
    image: "/images/collection/kundan-necklace.jpg",
    isNew: false,
  },
  {
    id: 3,
    name: "Temple Gold Necklace",
    category: "Necklaces",
    price: "₹3,20,000",
    image: "/images/collection/temple-jewelry.jpg",
    isNew: false,
  },
  {
    id: 4,
    name: "Pearl Jhumka Earrings",
    category: "Earrings",
    price: "₹85,000",
    image: "/images/collection/jhumka-earrings.jpg",
    isNew: true,
  },
  {
    id: 5,
    name: "Meenakari Gold Bangles",
    category: "Bangles",
    price: "₹1,65,000",
    image: "/images/collection/gold-bangles.jpg",
    isNew: false,
  },
  {
    id: 6,
    name: "Antique Ruby Ring",
    category: "Rings",
    price: "₹95,000",
    image: "/images/collection/antique-ring.jpg",
    isNew: false,
  },
]

export function CollectionGrid() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set())

  const toggleLike = (id: number) => {
    setLikedIds(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {products.map((product, index) => (
        <AnimatedSection key={product.id} variant="fadeUp" delay={index * 100}>
          <div
            className="group relative bg-muted overflow-hidden cursor-pointer"
            onMouseEnter={() => setHoveredId(product.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
              />
              
              {/* Shimmer Effect on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 delay-200 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>
              
              {/* New Badge with Animation */}
              {product.isNew && (
                <div className="absolute top-4 left-4 bg-gold text-navy text-xs font-medium tracking-wider uppercase px-3 py-1 animate-pulse">
                  New
                </div>
              )}

              {/* Hover Overlay with Staggered Buttons */}
              <div
                className={`absolute inset-0 bg-navy/70 flex items-center justify-center gap-3 transition-all duration-500 ${
                  hoveredId === product.id ? "opacity-100" : "opacity-0"
                }`}
              >
                <button
                  type="button"
                  className={`w-12 h-12 bg-cream flex items-center justify-center hover:bg-gold transition-all duration-300 transform ${
                    hoveredId === product.id ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: hoveredId === product.id ? "100ms" : "0ms" }}
                  aria-label="Quick view"
                >
                  <Eye className="w-5 h-5 text-navy" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleLike(product.id)}
                  className={`w-12 h-12 flex items-center justify-center transition-all duration-300 transform ${
                    likedIds.has(product.id) ? "bg-gold" : "bg-cream hover:bg-gold"
                  } ${hoveredId === product.id ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                  style={{ transitionDelay: hoveredId === product.id ? "200ms" : "0ms" }}
                  aria-label="Add to wishlist"
                >
                  <Heart className={`w-5 h-5 text-navy transition-all duration-300 ${likedIds.has(product.id) ? "fill-navy scale-110" : ""}`} />
                </button>
                <button
                  type="button"
                  className={`w-12 h-12 bg-cream flex items-center justify-center hover:bg-gold transition-all duration-300 transform ${
                    hoveredId === product.id ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: hoveredId === product.id ? "300ms" : "0ms" }}
                  aria-label="Add to cart"
                >
                  <ShoppingBag className="w-5 h-5 text-navy" />
                </button>
              </div>

              {/* Border animation on hover */}
              <div className={`absolute inset-0 border-2 transition-all duration-500 pointer-events-none ${
                hoveredId === product.id ? "border-gold/50 m-3" : "border-transparent m-6"
              }`} />
            </div>

            {/* Product Info */}
            <div className="p-6 bg-navy border-t border-gold/20 relative overflow-hidden">
              {/* Animated background line */}
              <div className={`absolute bottom-0 left-0 h-0.5 bg-gold transition-all duration-500 ${
                hoveredId === product.id ? "w-full" : "w-0"
              }`} />
              
              <p className="text-gold/70 text-xs tracking-wider uppercase mb-2 transition-colors duration-300 group-hover:text-gold">
                {product.category}
              </p>
              <h3 className="font-serif text-lg text-cream font-medium mb-2 transition-transform duration-300 group-hover:translate-x-1">
                {product.name}
              </h3>
              <p className="text-gold font-medium text-lg">
                {product.price}
              </p>
            </div>
          </div>
        </AnimatedSection>
      ))}
    </div>
  )
}
