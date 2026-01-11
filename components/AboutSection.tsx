import Link from 'next/link'

export default function AboutSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                Ghandouri Store, une <span className="text-gradient">Tradition Vivante</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Depuis des générations, les artisans tunisiens perpétuent un savoir-faire unique,
                transmis de père en fils. Chaque création est le fruit d'un travail minutieux et
                d'une passion authentique pour l'artisanat traditionnel.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                En achetant nos produits, vous soutenez directement ces artisans et contribuez
                à préserver un patrimoine culturel précieux. Chaque pièce est unique et témoigne
                de la richesse et de la diversité de l'artisanat tunisien.
              </p>
              <Link href="/a-propos" className="btn-primary inline-block">
                En savoir plus
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 animate-slide-up">
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white shadow-lg">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-sm opacity-90">Artisanat Authentique</div>
              </div>
              <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl p-6 text-white shadow-lg">
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-sm opacity-90">Produits Uniques</div>
              </div>
              <div className="bg-gradient-to-br from-earth-500 to-earth-600 rounded-xl p-6 text-white shadow-lg">
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-sm opacity-90">Artisans Partenaires</div>
              </div>
              <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl p-6 text-white shadow-lg">
                <div className="text-4xl font-bold mb-2">1000+</div>
                <div className="text-sm opacity-90">Clients Satisfaits</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
