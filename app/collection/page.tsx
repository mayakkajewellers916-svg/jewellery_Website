import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CollectionGrid } from "@/components/collection/collection-grid"
import { CollectionFilters } from "@/components/collection/collection-filters"

export const metadata = {
  title: "Collection | Mayakka Jewels",
  description: "Explore our exquisite collection of handcrafted Indian jewelry - from bridal sets to contemporary designs.",
}

export default function CollectionPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-navy">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold text-sm font-medium tracking-[0.3em] uppercase mb-4">
            Our Collections
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream font-semibold mb-6 text-balance">
            Exquisite Creations
          </h1>
          <p className="text-cream/70 text-lg md:text-xl max-w-2xl mx-auto">
            Discover timeless pieces crafted with passion and precision. 
            Each creation tells a unique story of heritage and elegance.
          </p>
        </div>
      </section>

      {/* Collection Content */}
      <section className="py-12 md:py-16 bg-navy-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <CollectionFilters />
          <CollectionGrid />
        </div>
      </section>

      <Footer />
    </main>
  )
}
