# Commandes Rapides

## Installation initiale

```bash
# Installer Angular CLI globalement
npm install -g @angular/cli

# Naviguer dans le dossier du projet
cd angular-frontend

# Installer les dépendances
npm install
```

## Démarrage

```bash
# Démarrer le serveur de développement
ng serve

# Ou avec un port spécifique
ng serve --port 4200

# Avec le proxy configuré (recommandé)
ng serve --proxy-config proxy.conf.json
```

L'application sera accessible sur : **http://localhost:4200**

## Build

```bash
# Build de production
ng build

# Build de développement
ng build --configuration development
```

## Autres commandes utiles

```bash
# Générer un nouveau composant
ng generate component nom-du-composant

# Générer un nouveau service
ng generate service nom-du-service

# Vérifier la version d'Angular CLI
ng version
```

## Ordre de démarrage recommandé

1. **Démarrer l'API ASP.NET Core** (sur le port 7250)
2. **Démarrer Angular** : `ng serve`
3. **Ouvrir le navigateur** : http://localhost:4200
