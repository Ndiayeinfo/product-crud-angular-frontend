# Application Angular - Gestion des Produits (CRUD)

Application frontend Angular pour gérer les produits via une API ASP.NET Core.

## Prérequis

- Node.js (v18 ou supérieur)
- Angular CLI (v18 ou supérieur)
- API ASP.NET Core démarrée sur `https://localhost:7250`

## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Démarrer l'application :
```bash
ng serve
```

L'application sera accessible sur `http://localhost:4200`

## Configuration de l'API

Si votre API tourne sur un autre port, modifiez l'URL dans :
`src/app/services/product.service.ts`

```typescript
private apiUrl = 'https://localhost:7250/api/Product';
```

## Fonctionnalités

- ✅ Liste des produits
- ✅ Ajout d'un produit
- ✅ Modification d'un produit
- ✅ Suppression d'un produit
- ✅ Validation des formulaires
- ✅ Interface moderne et responsive

## Structure du Projet

```
src/
├── app/
│   ├── components/
│   │   ├── product-list/      # Liste des produits
│   │   ├── product-add/        # Formulaire d'ajout
│   │   └── product-edit/       # Formulaire de modification
│   ├── models/
│   │   └── product.model.ts    # Interface Product
│   ├── services/
│   │   └── product.service.ts  # Service pour l'API
│   ├── app.component.ts
│   └── app.routes.ts
├── styles.css
└── index.html
```

## Notes importantes

- Assurez-vous que CORS est configuré dans votre API ASP.NET Core
- L'API doit être démarrée avant d'utiliser l'application
- Les certificats SSL auto-signés peuvent nécessiter une configuration spéciale
