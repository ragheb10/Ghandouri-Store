import Link from 'next/link'
import { products } from '@/data/products'
import ProductCard from './ProductCard'

export default function FeaturedProducts() {
  // Sélectionner les produits les mieux notés ou nouveaux
  const featuredProducts = products
    .filter(p => p.rating && p.rating >= 4.5 || p.isNew)
    .slice(0, 8)

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Produits en <span className="text-gradient">Vedette</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Découvrez notre sélection de produits artisanaux les plus appréciés par nos clients
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/produits" className="btn-primary inline-block">
            Voir tous les produits
          </Link>
        </div>
      </div>
    </section>
  )
}
