"use client"

const categories = ["All", "Necklaces", "Earrings", "Bangles", "Rings", "Bridal Sets"]

interface CollectionFiltersProps {
  activeCategory: string
  setActiveCategory: (category: string) => void
}

export function CollectionFilters({ activeCategory, setActiveCategory }: CollectionFiltersProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => setActiveCategory(category)}
          className={`px-6 py-3 text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
            activeCategory === category
              ? "bg-gold text-navy"
              : "border border-gold/30 text-cream/70 hover:border-gold hover:text-gold"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

