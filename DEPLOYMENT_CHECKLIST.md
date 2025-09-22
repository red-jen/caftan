# 📋 NindoHost cPanel Deployment Quick Checklist

## Before Upload

-   [x] Build completed: `npm run build` ✅
-   [ ] Database credentials ready
-   [ ] Domain/subdomain decided
-   [ ] SSL certificate plan

## Upload Process

-   [ ] Create database in cPanel
-   [ ] Upload all files except node_modules/
-   [ ] Create .env file with production settings
-   [ ] Set file permissions (755 for folders, 644 for files)

## Commands to Run (in cPanel Terminal)

```bash
# Navigate to your project folder
cd public_html/your-project-folder

# Clear caches
php artisan config:clear
php artisan cache:clear

# Run migrations
php artisan migrate --force

# Seed database
php artisan db:seed --class=ProductSeeder --force
php artisan db:seed --class=UserRoleSeeder --force

# Create storage link
php artisan storage:link

# Cache for production
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## Test These Features

-   [ ] Homepage loads
-   [ ] Collection page works
-   [ ] Product search/filter
-   [ ] Quick view modal
-   [ ] Rent/Buy selection
-   [ ] Add to cart
-   [ ] Cart page
-   [ ] User registration
-   [ ] User login
-   [ ] Admin panel (if admin user)

## Important Files to Check

-   [ ] `.env` - production settings
-   [ ] `public/build/` - contains built assets
-   [ ] `storage/` - proper permissions
-   [ ] `bootstrap/cache/` - proper permissions

## Troubleshooting

If you get errors:

1. Check Laravel logs: `storage/logs/laravel.log`
2. Verify database connection
3. Ensure all permissions are correct
4. Clear all caches again

## Support

-   NindoHost Support: For hosting issues
-   Laravel Logs: For application errors
-   Browser Console: For frontend issues

Your QeftAN store features:
✨ Moroccan-themed design
🛍️ Rent/Buy functionality  
🛒 Shopping cart
👤 User accounts
⚙️ Admin panel
📱 Mobile responsive
