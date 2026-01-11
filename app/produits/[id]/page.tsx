'use client'

import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { products } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { useState, useEffect } from 'react'
import { FiShoppingCart, FiStar, FiMinus, FiPlus, FiArrowLeft, FiHeart, FiShare2 } from 'react-icons/fi'
import Link from 'next/link'

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const [isAdding, setIsAdding] = useState(false)

  const product = products.find(p => p.id === params.id)

  useEffect(() => {
    if (!product) {
      router.push('/produits')
    }
  }, [product, router])

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">Produit non trouvé</h2>
          <Link href="/produits" className="btn-primary inline-block">
            Retour aux produits
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = async () => {
    setIsAdding(true)
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setTimeout(() => setIsAdding(false), 500)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    setTimeout(() => {
      router.push('/checkout')
    }, 500)
  }

  // Produits similaires
  const relatedProducts = products
    .filter(p => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/produits" className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-6 transition-colors">
        <FiArrowLeft className="w-4 h-4" />
        Retour aux produits
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden shadow-lg">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
          {product.isNew && (
            <span className="absolute top-4 left-4 bg-primary-600 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md">
              Nouveau
            </span>
          )}
        </div>

        {/* Détails */}
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">{product.name}</h1>
          
          {product.rating && (
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(product.rating!) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600 font-medium">
                {product.rating.toFixed(1)} ({product.reviews} avis)
              </span>
            </div>
          )}

          <div className="text-5xl font-bold text-primary-600 mb-6">
            {product.price} TND
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-8 p-4 bg-gray-50 rounded-lg">
            <div className="space-y-2">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">Catégorie:</span> {product.category}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">Disponibilité:</span>
                <span className={`font-semibold ml-2 ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                  {product.inStock ? 'En stock' : 'Rupture de stock'}
                </span>
              </p>
            </div>
          </div>

          {/* Quantité */}
          <div className="mb-8">
            <label className="block text-sm font-semibold mb-3 text-gray-900">Quantité</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-primary-600 transition-colors"
              >
                <FiMinus className="w-5 h-5" />
              </button>
              <span className="text-2xl font-semibold w-16 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-primary-600 transition-colors"
              >
                <FiPlus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Boutons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || isAdding}
              className={`btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                isAdding ? 'bg-green-600 hover:bg-green-700' : ''
              }`}
            >
              <FiShoppingCart className="w-5 h-5" />
              {isAdding ? 'Ajouté !' : 'Ajouter au panier'}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Acheter maintenant
            </button>
          </div>

          {/* Actions supplémentaires */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-3 rounded-lg border-2 transition-colors ${
                isFavorite
                  ? 'border-red-500 text-red-500 bg-red-50'
                  : 'border-gray-300 text-gray-600 hover:border-primary-600 hover:text-primary-600'
              }`}
            >
              <FiHeart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button className="p-3 rounded-lg border-2 border-gray-300 text-gray-600 hover:border-primary-600 hover:text-primary-600 transition-colors">
              <FiShare2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Produits similaires */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Produits similaires</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link key={relatedProduct.id} href={`/produits/${relatedProduct.id}`}>
                <div className="card group">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <Image
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors line-clamp-1">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-lg font-bold text-primary-600">{relatedProduct.price} TND</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
