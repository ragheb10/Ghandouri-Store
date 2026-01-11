/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // Export statique pour GitHub Pages
  images: {
    unoptimized: true, // Nécessaire pour l'export statique
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  // Optimisations
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  // Base path pour GitHub Pages (si vous utilisez un sous-dossier)
  // basePath: '/ghandouri-store',
  // assetPrefix: '/ghandouri-store',
}

module.exports = nextConfig
