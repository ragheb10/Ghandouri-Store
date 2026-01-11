'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FiSearch } from 'react-icons/fi'

export default function Hero() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/produits?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <section className="relative gradient-bg text-white overflow-hidden">
      {/* Pattern décoratif */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo dans Hero */}
          <div className="mb-8 animate-fade-in flex justify-center">
            <div className="relative h-32 md:h-40 lg:h-48 w-auto">
              <Image
                src="/images/logo.png"
                alt="Ghandouri Store"
                width={400}
                height={192}
                className="h-32 md:h-40 lg:h-48 w-auto object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in">
            Bienvenue chez Ghandouri Store
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 animate-slide-up">
            Des créations uniques, fabriquées à la main par des artisans passionnés.
            Chaque pièce raconte une histoire, chaque détail témoigne d'un savoir-faire ancestral.
          </p>
          
          {/* Barre de recherche */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8 animate-scale-in">
            <div className="flex gap-2 bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/20">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit..."
                className="flex-1 bg-transparent text-white placeholder-gray-300 px-4 py-3 outline-none"
              />
              <button
                type="submit"
                className="bg-white text-primary-600 p-3 rounded-full hover:bg-gray-100 transition-colors"
              >
                <FiSearch className="w-5 h-5" />
              </button>
            </div>
          </form>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link href="/produits" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-center">
              Explorer la collection
            </Link>
            <Link href="/a-propos" className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 text-center">
              En savoir plus
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </section>
  )
}
