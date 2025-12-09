# Laravel Backend (API) - Quickstart

This folder contains the Laravel API scaffold for the Car Accessories site.

Prerequisites:
- PHP 8.1+
- Composer
- MySQL

Quick setup:

1. Create project (if you didn't use composer to create this folder):

```powershell
cd d:\Rabi_project
composer create-project laravel/laravel backend
cd backend
```

2. Copy the included files into the Laravel project structure. The example controller, model, routes and migrations in `d:\Rabi_project\backend` are ready to be placed into the correct `app/` and `database/` paths. If you used `composer create-project` you'll already have those directories.

3. Configure `.env` (copy `.env.example` to `.env`) and update database credentials.

4. Install jwt-auth and set secret (optional if using JWT):

```powershell
composer require tymon/jwt-auth
php artisan vendor:publish --provider="Tymon\JWTAuth\Providers\LaravelServiceProvider"
php artisan jwt:secret
```

5. Run migrations and seed admin user (example):

```powershell
php artisan migrate
php artisan tinker
>>> \App\Models\User::create(['name'=>'Admin','email'=>'admin@example.com','password'=>Hash::make('password'),'role'=>'admin']);
```

6. Serve API locally:

```powershell
php artisan serve --host=127.0.0.1 --port=8000
```

API base: `http://localhost:8000/api`

Note: Do NOT commit `.env` or `vendor` to Git.
