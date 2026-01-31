# Commandes pour pousser le projet Angular vers GitHub

## 📝 Suggestions de noms de repository

Voici quelques suggestions de noms pour votre repository GitHub :

1. **`product-crud-angular-frontend`** ⭐ (Recommandé)
   - Simple, clair, décrit bien le projet frontend

2. **`angular-product-crud`**
   - Met l'accent sur Angular

3. **`product-management-angular`**
   - Plus orienté métier

4. **`angular-crud-frontend`**
   - Technique et descriptif

5. **`product-crud-ui`**
   - Indique que c'est l'interface utilisateur

---

## 🚀 Commandes Git à exécuter

### ⚠️ IMPORTANT : Exécuter les commandes dans le dossier angular-frontend

Toutes les commandes doivent être exécutées depuis le dossier `angular-frontend`.

---

### Étape 1 : Naviguer vers le dossier angular-frontend

```powershell
cd angular-frontend
```

---

### Étape 2 : Vérifier que Git est installé

```powershell
git --version
```

Si Git n'est pas installé, téléchargez-le depuis : https://git-scm.com/download/win

---

### Étape 3 : Initialiser le repository Git

```powershell
git init
```

---

### Étape 4 : Vérifier le statut des fichiers

```powershell
git status
```

Cela vous montrera quels fichiers seront ajoutés au repository (le .gitignore exclura automatiquement node_modules, dist, etc.).

---

### Étape 5 : Ajouter tous les fichiers

```powershell
git add .
```

---

### Étape 6 : Faire le premier commit

```powershell
git commit -m "Initial commit: Angular CRUD Frontend

- Application Angular avec composants CRUD complets
- Service pour communiquer avec l'API ASP.NET Core
- Formulaires réactifs avec validation
- Interface moderne et responsive
- Support Docker pour le développement
- Configuration CORS et proxy"
```

---

### Étape 7 : Créer le repository sur GitHub

1. Allez sur https://github.com
2. Cliquez sur le bouton **"+"** en haut à droite
3. Sélectionnez **"New repository"**
4. Remplissez les informations :
   - **Repository name** : `product-crud-angular-frontend` (ou votre choix)
   - **Description** : `Frontend Angular pour application CRUD de gestion de produits`
   - **Visibility** : Public ou Private (selon votre préférence)
   - **NE COCHEZ PAS** "Initialize this repository with a README" (on a déjà des fichiers)
5. Cliquez sur **"Create repository"**

---

### Étape 8 : Ajouter le remote GitHub

Remplacez `VOTRE_USERNAME` et `NOM_DU_REPO` par vos valeurs :

```powershell
git remote add origin https://github.com/VOTRE_USERNAME/NOM_DU_REPO.git
```

**Exemple** :
```powershell
git remote add origin https://github.com/youssou/product-crud-angular-frontend.git
```

---

### Étape 9 : Renommer la branche principale en "main" (si nécessaire)

```powershell
git branch -M main
```

---

### Étape 10 : Pousser le code vers GitHub

```powershell
git push -u origin main
```

Si vous êtes sur la branche `master` au lieu de `main` :
```powershell
git push -u origin master
```

---

### Étape 11 : Vérifier que tout est bien poussé

Allez sur votre repository GitHub et vérifiez que tous les fichiers sont présents (mais pas node_modules, dist, etc.).

---

## 🔐 Authentification GitHub

Si c'est la première fois que vous poussez vers GitHub, vous devrez vous authentifier :

### Option 1 : Personal Access Token (Recommandé)

1. Allez sur GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Cliquez sur "Generate new token (classic)"
3. Donnez un nom au token (ex: "Angular Frontend")
4. Sélectionnez les scopes : `repo` (tous les sous-scopes)
5. Cliquez sur "Generate token"
6. **Copiez le token** (vous ne pourrez plus le voir après)
7. Quand Git vous demande votre mot de passe, utilisez le token au lieu du mot de passe

### Option 2 : GitHub CLI

```powershell
# Installer GitHub CLI
winget install GitHub.cli

# Se connecter
gh auth login
```

---

## 📋 Commandes complètes (copier-coller)

Voici toutes les commandes dans l'ordre, **à exécuter depuis le dossier angular-frontend** :

```powershell
# 1. Naviguer vers angular-frontend (si pas déjà dedans)
cd angular-frontend

# 2. Initialiser Git
git init

# 3. Vérifier le statut
git status

# 4. Ajouter tous les fichiers
git add .

# 5. Faire le commit
git commit -m "Initial commit: Angular CRUD Frontend"

# 6. Renommer la branche en main (si nécessaire)
git branch -M main

# 7. Ajouter le remote (remplacez par votre URL)
git remote add origin https://github.com/VOTRE_USERNAME/product-crud-angular-frontend.git

# 8. Pousser vers GitHub
git push -u origin main
```

---

## 🔄 Commandes pour les mises à jour futures

Une fois le projet poussé, pour les futures modifications :

```powershell
# Assurez-vous d'être dans angular-frontend
cd angular-frontend

# 1. Voir les modifications
git status

# 2. Ajouter les fichiers modifiés
git add .

# 3. Faire un commit
git commit -m "Description des modifications"

# 4. Pousser vers GitHub
git push
```

---

## ✅ Vérification finale

Après avoir poussé, vérifiez sur GitHub que :
- ✅ Tous les fichiers source sont présents (src/, package.json, angular.json, etc.)
- ✅ Le .gitignore fonctionne (pas de node_modules, dist, .angular, etc.)
- ✅ Les fichiers de configuration sont présents (tsconfig.json, etc.)
- ✅ Les fichiers Docker sont présents (Dockerfile, docker-compose.yml, etc.)
- ✅ Les fichiers de documentation sont présents (README.md, INSTRUCTIONS.md, etc.)

---

## 📁 Structure du repository sur GitHub

Votre repository GitHub devrait contenir :

```
angular-frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   ├── models/
│   │   ├── services/
│   │   └── ...
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── .gitignore
├── angular.json
├── package.json
├── tsconfig.json
├── Dockerfile
├── docker-compose.yml
├── README.md
├── INSTRUCTIONS.md
└── ...
```

Mais **PAS** :
- ❌ node_modules/
- ❌ dist/
- ❌ .angular/
- ❌ *.log
