# 🆓 Guide d'Hébergement Gratuit - www.ghandouristore.com

Ce guide vous explique comment héberger gratuitement votre site Ghandouri Store avec votre propre nom de domaine.

## 📋 Options d'Hébergement Gratuites

### Option 1 : Vercel (⭐ RECOMMANDÉ pour Next.js)
- ✅ **100% gratuit** pour projets personnels
- ✅ **Domaine personnalisé gratuit**
- ✅ **HTTPS automatique**
- ✅ **Déploiement automatique depuis Git**
- ✅ **CDN global** (très rapide)
- ✅ **Optimisé pour Next.js**

### Option 2 : Netlify
- ✅ **100% gratuit**
- ✅ **Domaine personnalisé gratuit**
- ✅ **HTTPS automatique**
- ✅ **Déploiement automatique**

### Option 3 : Cloudflare Pages
- ✅ **100% gratuit**
- ✅ **Domaine personnalisé gratuit**
- ✅ **HTTPS automatique**
- ✅ **CDN global**

---

## 🚀 Méthode 1 : Vercel (Recommandé)

### Étape 1 : Préparer votre Code

1. **Créer un compte GitHub** (si vous n'en avez pas)
   - Allez sur [github.com](https://github.com)
   - Créez un compte gratuit

2. **Créer un nouveau repository**
   - Cliquez sur "New repository"
   - Nom : `ghandouri-store` (ou autre)
   - Choisissez "Private" ou "Public"
   - Ne cochez PAS "Initialize with README"
   - Cliquez sur "Create repository"

3. **Uploader votre code sur GitHub**

   **Option A : Via GitHub Desktop (Facile)**
   - Téléchargez [GitHub Desktop](https://desktop.github.com)
   - Installez-le
   - Connectez-vous avec votre compte GitHub
   - Cliquez sur "Add" > "Add Existing Repository"
   - Sélectionnez le dossier "Site Gandouri"
   - Cliquez sur "Publish repository"
   - Cochez "Keep this code private" si vous voulez
   - Cliquez sur "Publish repository"

   **Option B : Via Git en ligne de commande**
   ```bash
   cd "Site Gandouri"
   git init
   git add .
   git commit -m "Initial commit - Ghandouri Store"
   git branch -M main
   git remote add origin https://github.com/VOTRE-USERNAME/ghandouri-store.git
   git push -u origin main
   ```

### Étape 2 : Créer un Compte Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur "Sign Up"
3. Choisissez "Continue with GitHub"
4. Autorisez Vercel à accéder à votre compte GitHub

### Étape 3 : Déployer votre Site

1. Dans Vercel, cliquez sur **"Add New Project"**
2. Sélectionnez votre repository `ghandouri-store`
3. Vercel détectera automatiquement Next.js
4. **Configuration** :
   - Framework Preset : Next.js (détecté automatiquement)
   - Root Directory : `./` (laisser par défaut)
   - Build Command : `npm run build` (automatique)
   - Output Directory : `.next` (automatique)
   - Install Command : `npm install` (automatique)

5. **Variables d'environnement** (optionnel pour l'instant) :
   - Vous pouvez ajouter plus tard si nécessaire

6. Cliquez sur **"Deploy"**
7. Attendez 2-3 minutes... Votre site sera en ligne ! 🎉

### Étape 4 : Configurer le Domaine Personnalisé

#### A. Acheter le Domaine (si pas encore fait)

**Options pour acheter le domaine :**
- [Namecheap](https://www.namecheap.com) - ~$10/an
- [GoDaddy](https://www.godaddy.com) - ~$12/an
- [Google Domains](https://domains.google) - ~$12/an
- [OVH](https://www.ovh.com) - ~€10/an (France)

**Recherchez "ghandouristore.com" et achetez-le**

#### B. Configurer le Domaine dans Vercel

1. Dans votre projet Vercel, allez dans **Settings** > **Domains**
2. Entrez `ghandouristore.com` et `www.ghandouristore.com`
3. Cliquez sur **"Add"**
4. Vercel vous donnera des **enregistrements DNS** à configurer

#### C. Configurer les DNS chez votre Registrar

**Si vous utilisez Namecheap :**

1. Connectez-vous à votre compte Namecheap
2. Allez dans **Domain List** > Cliquez sur **Manage** à côté de votre domaine
3. Allez dans l'onglet **Advanced DNS**
4. Ajoutez ces enregistrements :

   **Type A Record :**
   - Host: `@`
   - Value: `76.76.21.21` (IP Vercel - peut changer, vérifiez dans Vercel)
   - TTL: Automatic

   **Type CNAME Record :**
   - Host: `www`
   - Value: `cname.vercel-dns.com.` (ou ce que Vercel indique)
   - TTL: Automatic

**Si vous utilisez GoDaddy :**

1. Connectez-vous à GoDaddy
2. Allez dans **My Products** > **DNS**
3. Ajoutez les mêmes enregistrements que ci-dessus

**Si vous utilisez OVH :**

1. Connectez-vous à votre espace client OVH
2. Allez dans **Domaines** > Votre domaine > **Zone DNS**
3. Ajoutez les enregistrements A et CNAME

#### D. Attendre la Propagation DNS

- ⏱️ **Temps d'attente** : 5 minutes à 48 heures (généralement 1-2 heures)
- Vercel vérifiera automatiquement et activera HTTPS

### Étape 5 : Vérifier

1. Attendez quelques minutes
2. Vérifiez dans Vercel que le domaine est "Valid"
3. Visitez `https://www.ghandouristore.com` 🎉

---

## 🌐 Méthode 2 : Netlify

### Étape 1 : Préparer le Code (même que Vercel)

Créez un repository GitHub avec votre code.

### Étape 2 : Créer un Compte Netlify

1. Allez sur [netlify.com](https://netlify.com)
2. Cliquez sur "Sign up"
3. Choisissez "GitHub"

### Étape 3 : Déployer

1. Cliquez sur **"Add new site"** > **"Import an existing project"**
2. Sélectionnez votre repository GitHub
3. Configuration :
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Cliquez sur **"Deploy site"**

### Étape 4 : Configurer le Domaine

1. Allez dans **Site settings** > **Domain management**
2. Cliquez sur **"Add custom domain"**
3. Entrez `ghandouristore.com` et `www.ghandouristore.com`
4. Suivez les instructions pour configurer les DNS

---

## 🔧 Configuration DNS Détaillée

### Pour Vercel

Une fois que vous avez ajouté le domaine dans Vercel, vous verrez des instructions spécifiques. Généralement :

**Enregistrement A :**
```
Type: A
Name: @
Value: 76.76.21.21 (ou l'IP indiquée par Vercel)
TTL: 3600
```

**Enregistrement CNAME :**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com.
TTL: 3600
```

### Vérifier la Propagation DNS

Utilisez ces outils pour vérifier :
- [whatsmydns.net](https://www.whatsmydns.net)
- [dnschecker.org](https://dnschecker.org)

---

## 📝 Checklist Complète

### Avant le Déploiement
- [ ] Code uploadé sur GitHub
- [ ] Compte Vercel/Netlify créé
- [ ] Site déployé et fonctionnel
- [ ] Domaine `ghandouristore.com` acheté

### Configuration DNS
- [ ] Enregistrement A configuré (@)
- [ ] Enregistrement CNAME configuré (www)
- [ ] DNS propagés (vérifié avec dnschecker.org)
- [ ] HTTPS activé automatiquement

### Après le Déploiement
- [ ] Site accessible sur www.ghandouristore.com
- [ ] HTTPS fonctionne (cadenas vert)
- [ ] Redirection www → ghandouristore.com (ou inversement)
- [ ] Site fonctionne correctement

---

## 🆓 Coûts

### Hébergement
- **Vercel/Netlify** : **GRATUIT** ✅
- **Bandwidth** : Gratuit jusqu'à 100GB/mois (largement suffisant)
- **Builds** : Gratuit (illimité pour projets personnels)

### Domaine
- **ghandouristore.com** : ~$10-15/an (une seule fois par an)
- **Total annuel** : ~$10-15 seulement ! 💰

---

## 🔒 HTTPS Automatique

Les deux plateformes (Vercel et Netlify) activent automatiquement HTTPS gratuit avec Let's Encrypt. Aucune configuration nécessaire !

---

## 🚀 Déploiements Automatiques

Une fois configuré, chaque fois que vous poussez du code sur GitHub :
- ✅ Le site se met à jour automatiquement
- ✅ Build automatique
- ✅ Déploiement en quelques minutes
- ✅ Aucune action manuelle nécessaire

---

## 📞 Support

### Vercel
- Documentation : [vercel.com/docs](https://vercel.com/docs)
- Support : support@vercel.com

### Netlify
- Documentation : [docs.netlify.com](https://docs.netlify.com)
- Support : support@netlify.com

---

## ⚠️ Notes Importantes

1. **Domaine gratuit** : Vercel et Netlify offrent des sous-domaines gratuits (ex: ghandouri-store.vercel.app), mais pour un domaine personnalisé comme `ghandouristore.com`, vous devez l'acheter (environ $10-15/an).

2. **Propagation DNS** : La première configuration peut prendre jusqu'à 48h, mais généralement c'est 1-2 heures.

3. **Renouvellement** : N'oubliez pas de renouveler votre domaine chaque année.

4. **Backup** : Votre code est sur GitHub, donc vous avez toujours une sauvegarde.

---

## 🎉 Résultat Final

Une fois tout configuré, vous aurez :
- ✅ Site en ligne sur **www.ghandouristore.com**
- ✅ HTTPS automatique (sécurisé)
- ✅ Déploiements automatiques
- ✅ Performance optimale
- ✅ **Tout GRATUIT** (sauf le domaine ~$10/an)

---

**Bon hébergement ! 🚀**

*Guide créé le : 11 janvier 2025*
