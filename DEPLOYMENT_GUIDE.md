# 🚀 QeftAN Store Deployment Guide for NindoHost cPanel

## 📋 Pre-Deployment Checklist

### 1. Files to Upload

```
✅ All project files except:
   - node_modules/ (don't upload)
   - .env (create new on server)
   - storage/logs/* (will be created)
   - bootstrap/cache/* (will be created)
```

### 2. Production Environment File

Create `.env` file on server with these settings:

```env
APP_NAME=QeftAN
APP_ENV=production
APP_KEY=base64:9RnYgmoH48NUBXLgw5iSIxnAwxYCR4BW6cyZ6f0RpI0=
APP_DEBUG=false
APP_URL=https://yourdomain.com

APP_LOCALE=en
APP_FALLBACK_LOCALE=en
APP_FAKER_LOCALE=en_US

APP_MAINTENANCE_DRIVER=file
PHP_CLI_SERVER_WORKERS=4
BCRYPT_ROUNDS=12

LOG_CHANNEL=stack
LOG_STACK=single
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=error

# Database Configuration (Get from cPanel)
DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_ENCRYPT=false
SESSION_PATH=/
SESSION_DOMAIN=.yourdomain.com

BROADCAST_CONNECTION=log
FILESYSTEM_DISK=local
QUEUE_CONNECTION=database

CACHE_STORE=database
MEMCACHED_HOST=127.0.0.1

REDIS_CLIENT=phpredis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

# Mail Configuration (Configure with your hosting provider)
MAIL_MAILER=smtp
MAIL_HOST=mail.yourdomain.com
MAIL_PORT=587
MAIL_USERNAME=noreply@yourdomain.com
MAIL_PASSWORD=your_email_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="noreply@yourdomain.com"
MAIL_FROM_NAME="${APP_NAME}"

VITE_APP_NAME="${APP_NAME}"
```

## 🛠️ Step-by-Step Deployment Process

### Step 1: Prepare Your Files

1. **Build Production Assets** (Already Done ✅)

    ```bash
    npm run build
    ```

2. **Create Deployment Package**
    - Copy all files EXCEPT:
        - `node_modules/`
        - `.env` (will create new one)
        - `storage/logs/`
        - `bootstrap/cache/`

### Step 2: cPanel Database Setup

1. **Create MySQL Database**

    - Go to cPanel → MySQL Databases
    - Create database: `yourusername_qeftan`
    - Create user: `yourusername_qeftan`
    - Assign user to database with ALL PRIVILEGES

2. **Note Database Credentials**
    ```
    DB_HOST=localhost
    DB_DATABASE=yourusername_qeftan
    DB_USERNAME=yourusername_qeftan
    DB_PASSWORD=your_chosen_password
    ```

### Step 3: Upload Files

1. **Upload via File Manager or FTP**

    - Extract project files to `public_html/` (for main domain)
    - Or `public_html/subdomain/` (for subdomain)

2. **Set Correct Permissions**
    ```
    storage/ → 755
    bootstrap/cache/ → 755
    public/ → 755
    ```

### Step 4: Configure Laravel

1. **Create .env File**

    - Use the production environment template above
    - Update with your actual database credentials

2. **Run Artisan Commands via Terminal**

    ```bash
    # Generate application key (if needed)
    php artisan key:generate

    # Clear config cache
    php artisan config:clear
    php artisan cache:clear
    php artisan route:clear
    php artisan view:clear

    # Run migrations
    php artisan migrate --force

    # Seed the database
    php artisan db:seed --class=ProductSeeder
    php artisan db:seed --class=UserRoleSeeder

    # Optimize for production
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    ```

### Step 5: Web Server Configuration

#### Option A: Subdirectory Installation

If installing in subdirectory, create `.htaccess` in `public_html/`:

```apache
RewriteEngine On
RewriteRule ^qeftan/(.*)$ qeftan/public/$1 [L]
```

#### Option B: Main Domain Installation

Move contents of `public/` to `public_html/` and update `index.php`:

```php
<?php
require __DIR__.'/bootstrap/app.php';
// Update paths accordingly
```

### Step 6: Storage Linking

```bash
php artisan storage:link
```

## 🔧 NindoHost Specific Configuration

### 1. PHP Version

-   Ensure PHP 8.2+ is selected in cPanel
-   Enable required extensions:
    -   BCMath
    -   Ctype
    -   Fileinfo
    -   JSON
    -   Mbstring
    -   OpenSSL
    -   PDO
    -   Tokenizer
    -   XML

### 2. File Permissions

```
Folders: 755
Files: 644
Special folders:
- storage/: 755
- bootstrap/cache/: 755
```

### 3. Memory Limits

In `.htaccess` or ask hosting provider:

```apache
php_value memory_limit 256M
php_value max_execution_time 300
php_value upload_max_filesize 64M
php_value post_max_size 64M
```

## 🗄️ Database Migration Commands

```bash
# Run in cPanel Terminal or SSH
cd public_html/your-project-folder

# Migrate database
php artisan migrate --force

# Seed products and users
php artisan db:seed --class=ProductSeeder
php artisan db:seed --class=UserRoleSeeder

# Add rental prices (if not already done)
php artisan migrate --force
```

## 🎯 Post-Deployment Checklist

### 1. Test Critical Features

-   [ ] Homepage loads correctly
-   [ ] Collection page displays products
-   [ ] Rent/Buy functionality works
-   [ ] Cart operations function
-   [ ] User registration/login
-   [ ] Product Quick View modal
-   [ ] Admin panel access

### 2. Security Setup

-   [ ] APP_DEBUG=false in .env
-   [ ] Strong database passwords
-   [ ] SSL certificate installed
-   [ ] .env file protected (not web accessible)

### 3. Performance Optimization

-   [ ] Config cached: `php artisan config:cache`
-   [ ] Routes cached: `php artisan route:cache`
-   [ ] Views cached: `php artisan view:cache`
-   [ ] Assets minified (done via build)

## 🔍 Troubleshooting Common Issues

### 1. 500 Internal Server Error

```bash
# Check Laravel logs
tail -f storage/logs/laravel.log

# Clear all caches
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear
```

### 2. Database Connection Issues

-   Verify database credentials in .env
-   Check if database user has proper privileges
-   Ensure database exists

### 3. Assets Not Loading

-   Verify build files exist in `public/build/`
-   Check `APP_URL` in .env matches your domain
-   Ensure proper file permissions

### 4. Storage Issues

```bash
# Fix storage permissions
chmod -R 755 storage/
chmod -R 755 bootstrap/cache/

# Recreate storage link
php artisan storage:link
```

## 📧 Support Contacts

### NindoHost Support

-   **Technical Issues**: Contact NindoHost support
-   **Database Setup**: Request assistance if needed
-   **SSL Certificate**: Enable through cPanel

### Laravel Application

-   **Migration Issues**: Run commands in order
-   **Permission Problems**: Use provided chmod commands
-   **Feature Testing**: Test each functionality after deployment

## 🎉 Go Live!

Once deployed, your QeftAN store will be accessible at:

-   **Main Domain**: `https://yourdomain.com`
-   **Subdomain**: `https://qeftan.yourdomain.com`
-   **Subdirectory**: `https://yourdomain.com/qeftan`

Your store features:

-   ✅ Beautiful Moroccan-themed design
-   ✅ Product collection with search/filter
-   ✅ Rent/Buy functionality
-   ✅ Shopping cart with rental options
-   ✅ User authentication
-   ✅ Admin panel for product management
-   ✅ Responsive mobile design

Good luck with your deployment! 🚀
