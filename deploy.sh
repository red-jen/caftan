#!/bin/bash

# QeftAN Deployment Script for NindoHost cPanel
# Run this script AFTER uploading files to your hosting

echo "🚀 Starting QeftAN Deployment..."

# Set proper permissions
echo "📁 Setting file permissions..."
find . -type f -exec chmod 644 {} \;
find . -type d -exec chmod 755 {} \;
chmod -R 755 storage/
chmod -R 755 bootstrap/cache/

# Install/Update Composer dependencies (if composer is available)
if command -v composer &> /dev/null; then
    echo "📦 Installing Composer dependencies..."
    composer install --optimize-autoloader --no-dev
else
    echo "⚠️  Composer not found. You may need to install dependencies manually."
fi

# Clear all caches
echo "🧹 Clearing caches..."
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear

# Run migrations
echo "🗄️  Running database migrations..."
php artisan migrate --force

# Seed the database with products and users
echo "🌱 Seeding database..."
php artisan db:seed --class=ProductSeeder --force
php artisan db:seed --class=UserRoleSeeder --force

# Create storage link
echo "🔗 Creating storage link..."
php artisan storage:link

# Cache for production
echo "⚡ Optimizing for production..."
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Generate APP_KEY if needed
echo "🔑 Checking application key..."
php artisan key:generate --show

echo "✅ Deployment completed!"
echo ""
echo "📝 Next steps:"
echo "1. Verify your .env file has correct database credentials"
echo "2. Test your website functionality"
echo "3. Set up SSL certificate in cPanel"
echo "4. Configure your domain DNS if needed"
echo ""
echo "🌟 Your QeftAN store should now be live!"
