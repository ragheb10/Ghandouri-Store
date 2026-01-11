# ⚡ Déploiement Rapide - Ghandouri Store

## 🎯 Objectif
Héberger www.ghandouristore.com gratuitement en 15 minutes

## 📦 Prérequis
- [ ] Compte GitHub (gratuit)
- [ ] Domaine ghandouristore.com acheté (~$10/an)
- [ ] Code du site dans le dossier "Site Gandouri"

## 🚀 Étapes Rapides

### 1. Uploader sur GitHub (5 min)

**Option Simple - GitHub Desktop :**
1. Téléchargez [GitHub Desktop](https://desktop.github.com)
2. Installez et connectez-vous
3. File > Add Local Repository
4. Sélectionnez le dossier "Site Gandouri"
5. Publish repository

**Option Avancée - Ligne de commande :**
```bash
cd "Site Gandouri"
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/ghandouri-store.git
git push -u origin main
```

### 2. Déployer sur Vercel (3 min)

1. Allez sur [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Add New Project
4. Importez votre repository
5. Cliquez Deploy
6. ✅ Votre site est en ligne !

### 3. Configurer le Domaine (7 min)

1. Dans Vercel : Settings > Domains
2. Ajoutez : `ghandouristore.com` et `www.ghandouristore.com`
3. Vercel vous donne les DNS à configurer
4. Allez chez votre registrar (Namecheap, GoDaddy, etc.)
5. Configurez les DNS comme indiqué par Vercel
6. Attendez 1-2 heures pour la propagation
7. ✅ www.ghandouristore.com est en ligne !

## 💡 Astuce

Pendant que vous attendez la propagation DNS, votre site est déjà accessible sur :
- `https://votre-projet.vercel.app`

## 📚 Documentation Complète

Voir `GUIDE_HEBERGEMENT_GRATUIT.md` pour les détails complets.

---

**C'est tout ! Votre site sera en ligne gratuitement ! 🎉**
