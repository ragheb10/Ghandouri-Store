# 🔐 Configuration des Variables d'Environnement

## Fichiers d'Environnement

### .env.local (Développement Local)
Créez ce fichier pour votre environnement de développement local.

```bash
# Copiez ce contenu dans un fichier .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_CONTACT_EMAIL=contact@gandouristore.tn
```

### .env.production (Production)
Créez ce fichier pour votre environnement de production.

```bash
# Copiez ce contenu dans un fichier .env.production
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com
NEXT_PUBLIC_CONTACT_EMAIL=contact@gandouristore.tn
```

## Variables Disponibles

| Variable | Description | Exemple |
|----------|-------------|---------|
| `NEXT_PUBLIC_SITE_URL` | URL complète du site | `https://gandouristore.tn` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email de contact | `contact@gandouristore.tn` |

## Instructions

1. **Pour le développement local** :
   ```bash
   cp ENV_SETUP.md .env.local
   # Puis éditez .env.local avec vos valeurs
   ```

2. **Pour la production** :
   - Sur Vercel : Ajoutez les variables dans Settings > Environment Variables
   - Sur Netlify : Ajoutez dans Site settings > Environment variables
   - Sur un VPS : Créez `.env.production` sur le serveur

## Sécurité

⚠️ **IMPORTANT** : Ne commitez JAMAIS les fichiers `.env.local` ou `.env.production` dans Git.
Ces fichiers sont automatiquement ignorés par `.gitignore`.
