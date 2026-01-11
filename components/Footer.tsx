import Link from 'next/link'
import { FiFacebook, FiInstagram, FiTwitter, FiMail } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* À propos */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Ghandouri Store</h3>
            <p className="text-sm">
              Votre destination pour découvrir l'authenticité et la beauté de l'artisanat tunisien.
              Chaque pièce est unique et fabriquée avec passion.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/produits" className="hover:text-primary-400 transition-colors">
                  Tous les produits
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-primary-400 transition-colors">
                  Catégories
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-primary-400 transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Service client */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Service client</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/livraison" className="hover:text-primary-400 transition-colors">
                  Livraison
                </Link>
              </li>
              <li>
                <Link href="/retours" className="hover:text-primary-400 transition-colors">
                  Retours
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/cgv" className="hover:text-primary-400 transition-colors">
                  CGV
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contactez-nous</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <FiMail className="w-4 h-4" />
                <span>contact@ghandouristore.tn</span>
              </div>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="hover:text-primary-400 transition-colors">
                  <FiFacebook className="w-5 h-5" />
                </a>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  <FiInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="hover:text-primary-400 transition-colors">
                  <FiTwitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Ghandouri Store. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
