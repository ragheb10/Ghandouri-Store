# 🚀 Guide de Déploiement - Site Gandouri

Ce guide vous explique comment déployer le site Gandouri Store sur différentes plateformes d'hébergement professionnel.

## 📋 Prérequis

- Compte sur la plateforme d'hébergement choisie
- Repository Git (GitHub, GitLab, Bitbucket)
- Node.js 18+ installé localement pour les tests

## 🔧 Préparation

### 1. Variables d'Environnement

Créez un fichier `.env.local` à partir de `.env.example` :

```bash
cp .env.example .env.local
```

Configurez les variables selon votre environnement.

### 2. Build Local (Test)

Testez le build avant le déploiement :

```bash
npm install
npm run build
npm start
```

## 🌐 Déploiement sur Vercel (Recommandé)

Vercel est la plateforme recommandée pour Next.js.

### Étapes

1. **Créer un compte** sur [vercel.com](https://vercel.com)

2. **Connecter votre repository Git**
   - Cliquez sur "New Project"
   - Importez votre repository

3. **Configuration automatique**
   - Vercel détecte automatiquement Next.js
   - Les paramètres sont pré-configurés

4. **Variables d'environnement**
   - Allez dans Settings > Environment Variables
   - Ajoutez vos variables depuis `.env.example`

5. **Déploiement**
   - Cliquez sur "Deploy"
   - Votre site sera en ligne en quelques minutes

### Avantages Vercel
- ✅ Déploiement automatique à chaque push
- ✅ HTTPS gratuit
- ✅ CDN global
- ✅ Optimisé pour Next.js

## 🌐 Déploiement sur Netlify

### Étapes

1. **Créer un compte** sur [netlify.com](https://netlify.com)

2. **Connecter votre repository**

3. **Configuration**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Utilisez le fichier `netlify.toml` inclus

4. **Variables d'environnement**
   - Allez dans Site settings > Environment variables
   - Ajoutez vos variables

5. **Déployer**

## 🌐 Déploiement sur AWS Amplify

### Étapes

1. **Créer un compte AWS**

2. **Accéder à AWS Amplify Console**

3. **Connecter votre repository**

4. **Configuration**
   - Framework: Next.js SSR
   - Build settings: Automatique

5. **Variables d'environnement**
   - Ajoutez dans la console Amplify

## 🌐 Déploiement sur un VPS (Serveur Dédié)

### Prérequis
- Serveur avec Node.js 18+
- Nginx ou Apache
- PM2 (gestionnaire de processus)

### Étapes

1. **Installer les dépendances sur le serveur**
```bash
ssh user@votre-serveur.com
cd /var/www/gandouri-store
npm install --production
```

2. **Build de production**
```bash
npm run build
```

3. **Configurer PM2**
```bash
npm install -g pm2
pm2 start npm --name "gandouri-store" -- start
pm2 save
pm2 startup
```

4. **Configurer Nginx**

Créer `/etc/nginx/sites-available/gandouri-store` :

```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Activer le site :
```bash
sudo ln -s /etc/nginx/sites-available/gandouri-store /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

5. **Configurer SSL avec Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d votre-domaine.com
```

## 🔒 Configuration SSL/HTTPS

### Vercel/Netlify
- SSL automatique et gratuit
- Renouvellement automatique

### VPS
- Utiliser Let's Encrypt (gratuit)
- Renouvellement automatique avec certbot

## 📊 Monitoring et Analytics

### Recommandations
- **Vercel Analytics** : Intégré avec Vercel
- **Google Analytics** : Ajouter le script dans `app/layout.tsx`
- **Sentry** : Pour le monitoring d'erreurs

## 🔄 Déploiement Continu (CI/CD)

### GitHub Actions

Créer `.github/workflows/deploy.yml` :

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm run deploy
```

## ✅ Checklist de Déploiement

- [ ] Variables d'environnement configurées
- [ ] Build local testé avec succès
- [ ] Repository Git à jour
- [ ] Domaine configuré (si applicable)
- [ ] SSL/HTTPS activé
- [ ] Analytics configuré
- [ ] Tests de performance effectués
- [ ] Backup de la base de données (si applicable)

## 🆘 Support

En cas de problème :
1. Vérifier les logs de déploiement
2. Consulter la documentation de la plateforme
3. Vérifier les variables d'environnement
4. Tester le build localement

---

**Bon déploiement ! 🚀**
