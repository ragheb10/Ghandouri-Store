# 📘 Site Gandouri - Guide Complet

## Table des Matières

1. [Introduction](#introduction)
2. [Vue d'ensemble du Projet](#vue-densemble-du-projet)
3. [Structure du Projet](#structure-du-projet)
4. [Technologies Utilisées](#technologies-utilisées)
5. [Installation et Configuration](#installation-et-configuration)
6. [Fonctionnalités](#fonctionnalités)
7. [Personnalisation](#personnalisation)
8. [Gestion du Contenu](#gestion-du-contenu)
9. [Modifications Effectuées](#modifications-effectuées)
10. [Déploiement](#déploiement)
11. [Résolution de Problèmes](#résolution-de-problèmes)

---

## Introduction

**Site Gandouri** est une plateforme e-commerce moderne et élégante dédiée à la vente de produits artisanaux tunisiens authentiques. Le site a été développé avec Next.js 14, TypeScript et Tailwind CSS, offrant une expérience utilisateur fluide et responsive.

### Informations du Projet
- **Nom du Site** : Gandouri Store
- **Type** : E-commerce / Boutique en ligne
- **Spécialité** : Produits artisanaux tunisiens
- **Version** : 1.0.0

---

## Vue d'ensemble du Projet

### Objectif
Créer une boutique en ligne moderne pour présenter et vendre des produits artisanaux tunisiens authentiques, avec un design élégant qui met en valeur l'artisanat traditionnel.

### Caractéristiques Principales
- ✅ Interface utilisateur moderne et responsive
- ✅ Catalogue de produits avec filtres et recherche
- ✅ Panier d'achat avec persistance locale
- ✅ Pages de détail produit
- ✅ Système de checkout
- ✅ Gestion des catégories avec images
- ✅ Design inspiré de l'artisanat tunisien

---

## Structure du Projet

```
Ragheb AI/
├── app/                          # Pages Next.js (App Router)
│   ├── page.tsx                 # Page d'accueil
│   ├── layout.tsx               # Layout principal avec Header/Footer
│   ├── globals.css              # Styles globaux
│   ├── produits/
│   │   ├── page.tsx             # Catalogue produits
│   │   └── [id]/
│   │       └── page.tsx         # Détail produit
│   ├── panier/
│   │   └── page.tsx             # Page panier
│   └── checkout/
│       └── page.tsx             # Page commande
│
├── components/                   # Composants React réutilisables
│   ├── Header.tsx               # En-tête avec navigation et logo
│   ├── Footer.tsx                # Pied de page
│   ├── Hero.tsx                 # Section hero de la page d'accueil
│   ├── Categories.tsx           # Affichage des catégories
│   ├── FeaturedProducts.tsx     # Produits en vedette
│   ├── ProductCard.tsx          # Carte produit
│   └── AboutSection.tsx         # Section à propos
│
├── context/                      # Contextes React
│   └── CartContext.tsx          # Gestion du panier d'achat
│
├── data/                         # Données statiques
│   ├── products.ts              # Liste des produits
│   └── categories.ts            # Catégories avec images
│
├── types/                        # Types TypeScript
│   └── product.ts               # Interfaces Product et CartItem
│
├── public/                       # Fichiers statiques
│   └── images/
│       ├── logo.png             # Logo Gandouri Store
│       └── categories/          # Images des catégories
│           ├── poterie.jpg
│           ├── textile.png
│           ├── Métal.jpg
│           ├── vannerie.jpg
│           ├── verre.jpg
│           ├── bijouterie.jpg
│           ├── cuir.jpg
│           └── bois.jpg
│
├── package.json                  # Dépendances et scripts
├── tsconfig.json                 # Configuration TypeScript
├── tailwind.config.js            # Configuration Tailwind CSS
├── next.config.js                # Configuration Next.js
└── README.md                     # Documentation de base
```

---

## Technologies Utilisées

### Framework et Bibliothèques
- **Next.js 14.0.4** : Framework React avec App Router
- **React 18.2.0** : Bibliothèque UI
- **TypeScript 5.3.3** : Typage statique
- **Tailwind CSS 3.4.0** : Framework CSS utilitaire
- **React Icons 4.12.0** : Bibliothèque d'icônes

### Outils de Développement
- **ESLint** : Linter pour la qualité du code
- **PostCSS** : Traitement CSS
- **Autoprefixer** : Préfixes CSS automatiques

---

## Installation et Configuration

### Prérequis
- Node.js (version 18 ou supérieure)
- npm ou yarn
- Un éditeur de code (VS Code recommandé)

### Installation

1. **Cloner ou accéder au projet**
```bash
cd "C:\Users\Ragheb\Desktop\Ragheb AI"
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

4. **Ouvrir dans le navigateur**
```
http://localhost:3000
```

### Scripts Disponibles

```json
{
  "dev": "next dev",           // Serveur de développement
  "build": "next build",        // Build de production
  "start": "next start",        // Serveur de production
  "lint": "next lint"           // Vérification du code
}
```

### Configuration pour Accès Mobile

Pour accéder au site depuis un smartphone sur le même réseau Wi-Fi :

1. Trouver l'adresse IP de l'ordinateur :
```powershell
ipconfig
```

2. Lancer le serveur avec :
```bash
npm run dev -- -H 0.0.0.0
```

3. Accéder depuis le smartphone :
```
http://VOTRE_IP:3000
```

---

## Fonctionnalités

### 1. Page d'Accueil
- **Hero Section** : Section principale avec titre et barre de recherche
- **Catégories** : Affichage des catégories avec images réelles
- **Produits en Vedette** : Sélection des meilleurs produits
- **Section À Propos** : Informations sur Gandouri Store

### 2. Catalogue Produits (`/produits`)
- Liste complète des produits
- **Recherche en temps réel** : Recherche par nom, description ou catégorie
- **Filtres** : Filtrage par catégorie
- **Tri** : Par nom, prix (croissant/décroissant), ou note
- Affichage en grille responsive

### 3. Page Détail Produit (`/produits/[id]`)
- Image principale du produit
- Description complète
- Note et avis clients
- Sélecteur de quantité
- Boutons "Ajouter au panier" et "Acheter maintenant"
- Produits similaires

### 4. Panier d'Achat (`/panier`)
- Liste des articles ajoutés
- Modification des quantités
- Suppression d'articles
- Calcul automatique du total
- Persistance dans le localStorage
- Lien vers le checkout

### 5. Checkout (`/checkout`)
- Formulaire de livraison
- Résumé de la commande
- Validation des données
- Confirmation de commande

### 6. Navigation
- Header sticky avec logo Gandouri Store
- Menu responsive (mobile/desktop)
- Recherche intégrée
- Compteur de panier en temps réel
- Navigation fluide entre les pages

---

## Personnalisation

### Modifier les Couleurs

Les couleurs sont définies dans `tailwind.config.js` :

```javascript
colors: {
  primary: {
    // Couleurs principales (orange/terre)
    500: '#f27019',
    600: '#d45a0f',
    // ...
  },
  accent: {
    // Couleurs d'accentuation
    500: '#cd8c50',
    600: '#a87040',
    // ...
  },
  earth: {
    // Tons terreux
    500: '#cdb48c',
    // ...
  }
}
```

### Modifier le Logo

1. Remplacer le fichier : `public/images/logo.png`
2. Ajuster la taille dans `components/Header.tsx` si nécessaire :
```typescript
<Image
  src="/images/logo.png"
  alt="Gandouri Store"
  width={150}  // Ajuster selon vos besoins
  height={48}
  className="h-12 w-auto object-contain"
/>
```

### Modifier les Styles

Les styles personnalisés sont dans `app/globals.css` :

```css
.btn-primary {
  /* Styles des boutons principaux */
}

.btn-secondary {
  /* Styles des boutons secondaires */
}

.card {
  /* Styles des cartes */
}
```

---

## Gestion du Contenu

### Ajouter/Modifier des Produits

Éditez le fichier `data/products.ts` :

```typescript
{
  id: '13',
  name: 'Nouveau Produit',
  description: 'Description du produit',
  price: 100,
  image: 'https://images.unsplash.com/...',
  category: 'Poterie',
  categorySlug: 'poterie',
  isNew: true,
  inStock: true,
  rating: 4.8,
  reviews: 15
}
```

### Ajouter/Modifier des Catégories

Éditez le fichier `data/categories.ts` :

```typescript
{
  id: '9',
  name: 'Nouvelle Catégorie',
  slug: 'nouvelle-categorie',
  icon: '🎨',
  image: '/images/categories/nouvelle-categorie.jpg',
  count: 5
}
```

**Important** : Ajoutez l'image correspondante dans `public/images/categories/`

### Modifier les Images de Catégories

1. Placez vos images dans `public/images/categories/`
2. Nommez-les selon le slug de la catégorie (ex: `poterie.jpg`, `textile.png`)
3. Mettez à jour le chemin dans `data/categories.ts`

### Modifier le Texte du Site

- **Header** : `components/Header.tsx`
- **Footer** : `components/Footer.tsx`
- **Hero** : `components/Hero.tsx`
- **À Propos** : `components/AboutSection.tsx`
- **Métadonnées** : `app/layout.tsx`

---

## Modifications Effectuées

### 1. Remplacement du Nom de la Société
- ✅ "Artisanat Tunisien" → "Gandouri Store"
- ✅ Logo "AT" → Logo "GS" → Logo image complet
- ✅ Email : contact@artisanat-tunisien.tn → contact@gandouristore.tn
- ✅ Tous les textes et métadonnées mis à jour

### 2. Intégration des Images de Catégories
- ✅ Création du dossier `public/images/categories/`
- ✅ Ajout des chemins d'images dans `data/categories.ts`
- ✅ Modification de `components/Categories.tsx` pour afficher les images
- ✅ Ajout d'effets de survol avec overlay

### 3. Ajout du Logo
- ✅ Copie du logo dans `public/images/logo.png`
- ✅ Remplacement de l'icône "GS" par l'image du logo
- ✅ Optimisation avec Next.js Image

### 4. Améliorations du Design
- ✅ Palette de couleurs inspirée de l'artisanat tunisien
- ✅ Animations et transitions modernes
- ✅ Design responsive mobile-first
- ✅ Effets de survol sur les cartes produits

### 5. Fonctionnalités Ajoutées
- ✅ Recherche en temps réel
- ✅ Filtrage par catégorie
- ✅ Tri des produits
- ✅ Système de favoris (interface prête)
- ✅ Affichage des notes et avis

---

## Déploiement

### Build de Production

```bash
npm run build
```

### Lancer en Production

```bash
npm start
```

### Déploiement sur Vercel (Recommandé)

1. Créer un compte sur [Vercel](https://vercel.com)
2. Connecter votre repository GitHub
3. Vercel détectera automatiquement Next.js
4. Le site sera déployé automatiquement

### Déploiement sur Autres Plateformes

- **Netlify** : Compatible avec Next.js
- **AWS Amplify** : Support Next.js
- **Heroku** : Nécessite un fichier `Procfile`

### Variables d'Environnement

Créez un fichier `.env.local` pour les variables d'environnement :

```env
NEXT_PUBLIC_SITE_URL=https://votre-site.com
```

---

## Résolution de Problèmes

### Erreur : "npm n'est pas reconnu"

**Solution** : Installer Node.js depuis [nodejs.org](https://nodejs.org)

### Erreur : "Failed to compile"

**Solutions** :
1. Vérifier les erreurs dans la console
2. Supprimer `.next` et `node_modules`, puis réinstaller :
```bash
rm -rf .next node_modules
npm install
```

### Images ne s'affichent pas

**Solutions** :
1. Vérifier que les images sont dans `public/images/`
2. Vérifier les chemins dans le code (commencent par `/images/`)
3. Vérifier `next.config.js` pour les domaines externes

### Problème de Politique d'Exécution PowerShell

**Solution** : Utiliser cmd.exe ou ajouter Node.js au PATH système

### Le site ne se charge pas sur mobile

**Solutions** :
1. Vérifier que le smartphone est sur le même Wi-Fi
2. Lancer avec `npm run dev -- -H 0.0.0.0`
3. Vérifier le pare-feu Windows

---

## Structure des Données

### Interface Product

```typescript
interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  categorySlug: string
  isNew?: boolean
  inStock: boolean
  rating?: number
  reviews?: number
}
```

### Interface CartItem

```typescript
interface CartItem {
  product: Product
  quantity: number
}
```

### Structure Category

```typescript
{
  id: string
  name: string
  slug: string
  icon: string
  image: string
  count: number
}
```

---

## Pages Disponibles

| Route | Description |
|-------|-------------|
| `/` | Page d'accueil avec hero, catégories et produits en vedette |
| `/produits` | Catalogue complet avec filtres et recherche |
| `/produits/[id]` | Détail d'un produit spécifique |
| `/panier` | Panier d'achat |
| `/checkout` | Finalisation de la commande |

---

## Fonctionnalités Futures

- [ ] Authentification utilisateur
- [ ] Système de paiement intégré (Stripe, PayPal)
- [ ] Backend API avec base de données
- [ ] Gestion des commandes
- [ ] Système de reviews et commentaires
- [ ] Mode sombre
- [ ] Multi-langue (FR/AR)
- [ ] Intégration avec système de livraison
- [ ] Newsletter
- [ ] Blog/Actualités

---

## Support et Contact

### Informations de Contact
- **Email** : contact@gandouristore.tn
- **Site** : Gandouri Store

### Ressources
- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Documentation TypeScript](https://www.typescriptlang.org/docs)

---

## Notes Importantes

### Sécurité
- ⚠️ Le panier est stocké localement (localStorage)
- ⚠️ Aucune authentification implémentée actuellement
- ⚠️ Le checkout est simulé (pas de paiement réel)

### Performance
- ✅ Images optimisées avec Next.js Image
- ✅ Code splitting automatique
- ✅ Lazy loading des composants

### Accessibilité
- ✅ Structure HTML sémantique
- ✅ Attributs alt sur les images
- ✅ Navigation au clavier

---

## Changelog

### Version 1.0.0 (2025-01-11)
- ✅ Création initiale du site
- ✅ Intégration du nom "Gandouri Store"
- ✅ Ajout des images de catégories
- ✅ Intégration du logo
- ✅ Système de panier fonctionnel
- ✅ Pages produits et checkout

---

## Conclusion

Ce guide documente l'ensemble du projet **Site Gandouri**. Pour toute question ou modification, référez-vous aux sections correspondantes de ce document.

**Bonne chance avec votre boutique en ligne ! 🚀**

---

*Dernière mise à jour : 11 janvier 2025*
