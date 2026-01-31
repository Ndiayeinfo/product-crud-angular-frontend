# Instructions d'Installation et de Démarrage

## 📋 Prérequis

- Node.js (v18 ou supérieur) - [Télécharger](https://nodejs.org/)
- Angular CLI (v18 ou supérieur)
- API ASP.NET Core démarrée sur `https://localhost:7250`

## 🚀 Installation

### 1. Installer Angular CLI (si pas déjà installé)

```bash
npm install -g @angular/cli
```

### 2. Naviguer vers le dossier du projet

```bash
cd angular-frontend
```

### 3. Installer les dépendances

```bash
npm install
```

## ▶️ Démarrage de l'application

### Option 1 : Avec le proxy (recommandé pour éviter les problèmes CORS)

```bash
ng serve
```

L'application sera accessible sur `http://localhost:4200`

### Option 2 : Sans proxy (nécessite la configuration CORS dans l'API)

```bash
ng serve --proxy-config proxy.conf.json
```

## ⚙️ Configuration

### Changer l'URL de l'API

Si votre API tourne sur un autre port, modifiez l'URL dans :
`src/app/services/product.service.ts`

```typescript
private apiUrl = 'https://localhost:7250/api/Product';
```

### Configuration du proxy

Le fichier `proxy.conf.json` est déjà configuré pour rediriger les requêtes `/api` vers `https://localhost:7250`.

Si votre API utilise un autre port, modifiez `proxy.conf.json` :

```json
{
  "/api": {
    "target": "https://localhost:VOTRE_PORT",
    "secure": false,
    "changeOrigin": true
  }
}
```

## 🔧 Configuration CORS dans l'API

**IMPORTANT** : Assurez-vous que CORS est configuré dans votre API ASP.NET Core.

Voir le fichier `CORS-Configuration.md` pour les instructions détaillées.

## 📁 Structure du Projet

```
angular-frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── product-list/      # Liste des produits
│   │   │   ├── product-add/        # Formulaire d'ajout
│   │   │   └── product-edit/       # Formulaire de modification
│   │   ├── models/
│   │   │   └── product.model.ts    # Interface Product
│   │   ├── services/
│   │   │   └── product.service.ts  # Service pour l'API
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── styles.css
│   └── index.html
├── proxy.conf.json
├── package.json
└── angular.json
```

## 🎯 Fonctionnalités

- ✅ **Liste des produits** : Affichage de tous les produits avec leurs détails
- ✅ **Ajout de produit** : Formulaire pour ajouter un nouveau produit
- ✅ **Modification de produit** : Formulaire pour modifier un produit existant
- ✅ **Suppression de produit** : Suppression avec confirmation
- ✅ **Validation des formulaires** : Validation en temps réel
- ✅ **Interface responsive** : Adaptée aux mobiles et tablettes
- ✅ **Design moderne** : Interface professionnelle et intuitive

## 🐛 Dépannage

### Erreur CORS

Si vous rencontrez des erreurs CORS :
1. Vérifiez que CORS est configuré dans votre API (voir `CORS-Configuration.md`)
2. Utilisez le proxy en démarrant avec `ng serve`

### Erreur de connexion à l'API

1. Vérifiez que l'API ASP.NET Core est démarrée
2. Vérifiez l'URL dans `product.service.ts`
3. Vérifiez que le port est correct (7250 par défaut)

### Certificat SSL auto-signé

Si vous avez des problèmes avec les certificats SSL auto-signés, vous pouvez :
1. Accepter le certificat dans votre navigateur
2. Ou utiliser HTTP au lieu de HTTPS (non recommandé en production)

## 📝 Notes

- L'application utilise Angular standalone components (pas de modules)
- Les formulaires utilisent Reactive Forms
- Le design est responsive et moderne
- Tous les champs requis sont validés avant soumission
