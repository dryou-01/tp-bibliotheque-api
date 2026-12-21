# TP de synthèse : API REST avec Laravel — Gestion d'une bibliothèque

Application complète permettant de gérer un catalogue de livres via une API REST développée avec **Laravel** et **MariaDB**, consommée par une interface Web **HTML / Bootstrap / JavaScript (`fetch`)**.

## Structure du dépôt

- `backend/` : API REST Laravel (Modèle `Livre`, Migration `livres`, `LivreController`, `StoreLivreRequest`, `UpdateLivreRequest`, `LivreResource`, CORS)
- `frontend/` : Interface Web (`index.html`, `app.js`)

## Prérequis

- PHP >= 8.2, Composer
- MariaDB / MySQL (XAMPP, WAMP ou Laragon)
- Extension VS Code : Live Server (pour le frontend)

## Instructions pour lancer le projet

### 1. Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate