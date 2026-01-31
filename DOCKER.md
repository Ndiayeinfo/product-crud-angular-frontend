# Guide Docker pour l'Application Angular

Ce guide explique comment utiliser Docker pour démarrer l'application Angular.

## 📋 Prérequis

- Docker Desktop installé et démarré
- API ASP.NET Core accessible (sur localhost:7250)

## 🚀 Démarrage avec Docker

### Option 1 : Production (Build + Nginx)

Cette option construit l'application et la sert avec Nginx :

```bash
docker-compose up --build
```

L'application sera accessible sur : **http://localhost:4200**

### Option 2 : Développement (Hot Reload)

Cette option démarre l'application en mode développement avec hot reload :

```bash
docker-compose -f docker-compose.dev.yml up --build
```

L'application sera accessible sur : **http://localhost:4200**

## 📝 Commandes Utiles

### Démarrer en arrière-plan
```bash
docker-compose up -d
```

### Arrêter les conteneurs
```bash
docker-compose down
```

### Voir les logs
```bash
docker-compose logs -f
```

### Reconstruire l'image
```bash
docker-compose build --no-cache
```

### Nettoyer
```bash
docker-compose down -v
docker system prune -a
```

## 🔧 Configuration

### Changer le port

Si vous voulez changer le port d'exposition, modifiez `docker-compose.yml` :

```yaml
ports:
  - "VOTRE_PORT:80"  # Pour production
  - "VOTRE_PORT:4200"  # Pour développement
```

### Accéder à l'API

L'application Docker utilise `host.docker.internal` pour accéder à l'API sur votre machine locale.

Si votre API tourne sur un autre port, modifiez `nginx.conf` :

```nginx
location /api {
    proxy_pass https://host.docker.internal:VOTRE_PORT;
    ...
}
```

## ⚠️ Notes Importantes

1. **API ASP.NET Core** : Assurez-vous que votre API est démarrée et accessible sur `localhost:7250`

2. **CORS** : Votre API doit autoriser les requêtes depuis `http://localhost:4200`

3. **Certificats SSL** : Si votre API utilise HTTPS avec un certificat auto-signé, le proxy nginx ignore la vérification SSL (`proxy_ssl_verify off`)

4. **Hot Reload** : En mode développement, les modifications de code sont reflétées automatiquement grâce aux volumes Docker

## 🐛 Dépannage

### L'application ne démarre pas

1. Vérifiez que Docker Desktop est démarré
2. Vérifiez les logs : `docker-compose logs`
3. Vérifiez que le port 4200 n'est pas déjà utilisé

### Erreurs de connexion à l'API

1. Vérifiez que l'API est démarrée
2. Vérifiez la configuration CORS dans l'API
3. Testez l'accès à l'API depuis votre navigateur

### Problèmes de build

1. Nettoyez les images Docker : `docker system prune -a`
2. Reconstruisez sans cache : `docker-compose build --no-cache`
