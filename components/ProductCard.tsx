'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types/product'
import { useCart } from '@/context/CartContext'
import { FiShoppingCart, FiStar, FiHeart } from 'react-icons/fi'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const [isFavorite, setIsFavorite] = useState(false)
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsAdding(true)
    addToCart(product)
    setTimeout(() => setIsAdding(false), 500)
  }

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorite(!isFavorite)
  }

  return (
    <Link href={`/produits/${product.id}`} className="card group">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2 flex gap-2">
          {product.isNew && (
            <span className="bg-primary-600 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md">
              Nouveau
            </span>
          )}
          {product.rating && product.rating >= 4.5 && (
            <span className="bg-accent-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md flex items-center gap-1">
              <FiStar className="w-3 h-3 fill-current" />
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>
        <button
          onClick={handleFavorite}
          className={`absolute top-2 right-2 p-2 rounded-full bg-white/90 backdrop-blur-sm transition-all ${
            isFavorite ? 'text-red-500' : 'text-gray-600'
          } hover:scale-110 opacity-0 group-hover:opacity-100`}
          aria-label="Ajouter aux favoris"
        >
          <FiHeart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold">
              Rupture de stock
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2 min-h-[2.5rem]">{product.description}</p>
        {product.rating && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating!) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>
        )}
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-primary-600">{product.price} TND</span>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock || isAdding}
            className={`p-2 rounded-lg transition-all ${
              isAdding
                ? 'bg-green-500 text-white'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            } disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-110`}
            aria-label="Ajouter au panier"
          >
            <FiShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </Link>
  )
}
