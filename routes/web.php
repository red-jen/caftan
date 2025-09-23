<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Admin\RentalController as AdminRentalController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

// Home page - Moroccan Caftan Landing Page
Route::get('/', [HomeController::class, 'index'])->name('home');

// Products pages
Route::get('/products', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/{product}', [ProductController::class, 'show'])->name('products.show');

// Additional pages for the Caftan store
Route::get('/about', [HomeController::class, 'about'])->name('about');
Route::get('/collection', [ProductController::class, 'collection'])->name('collection');
Route::get('/collection/{category}', [ProductController::class, 'collection'])->name('collection.category');

// Contact page
Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

// Wishlist page
Route::get('/wishlist', function () {
    return Inertia::render('Wishlist');
})->name('wishlist');

// Cart page
Route::get('/cart', function () {
    return Inertia::render('Cart');
})->name('cart');

// GET Logout route
Route::get('/logout', function () {
    Auth::logout();
    request()->session()->invalidate();
    request()->session()->regenerateToken();
    return redirect('/');
})->middleware('auth')->name('logout.get');

// User Dashboard - Role-based routing
Route::middleware(['auth', 'verified', 'rate.limit:user:100:1'])->group(function () {
    Route::get('/dashboard', function () {
        if (request()->user()->isAdmin()) {
            return redirect()->route('admin.panel');
        }
        return Inertia::render('Dashboard');
    })->name('dashboard');

    // Customer profile and account pages
    Route::get('/account', function () {
        return Inertia::render('Account/Profile');
    })->name('account.profile');

    Route::get('/account/orders', [OrderController::class, 'userOrders'])->name('account.orders');

    Route::get('/account/wishlist', function () {
        return Inertia::render('Account/Wishlist');
    })->name('account.wishlist');

    // Order Routes with additional rate limiting for order creation
    Route::get('/orders/create', [OrderController::class, 'create'])->name('orders.create');
    Route::post('/orders', [OrderController::class, 'store'])
        ->middleware(['rate.limit:user:5:10']) // 5 orders per 10 minutes max
        ->name('orders.store');
    Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{order}', [OrderController::class, 'show'])->name('orders.show');
});

// Test route (can be removed in production)
Route::get('/orders/test', function () {
    return Inertia::render('Orders/Test');
})->name('orders.test');

// Admin Routes
Route::middleware(['auth', 'admin', 'rate.limit:user:200:1'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
    Route::get('/panel', function () {
        $stats = [
            'total_products' => \App\Models\Product::count(),
            'active_products' => \App\Models\Product::where('status', 'active')->count(),
            'featured_products' => \App\Models\Product::where('is_featured', true)->count(),
            'draft_products' => \App\Models\Product::where('status', 'draft')->count(),
        ];
        return \Inertia\Inertia::render('Admin/Panel', ['stats' => $stats]);
    })->name('panel');
    
    Route::get('/users', [AdminDashboardController::class, 'users'])->name('users');
    Route::patch('/users/{user}/role', [AdminDashboardController::class, 'updateUserRole'])
        ->middleware(['rate.limit:user:10:60']) // Limit role changes
        ->name('users.update-role');
    Route::delete('/users/{user}', [AdminDashboardController::class, 'deleteUser'])
        ->middleware(['rate.limit:user:5:60']) // Limit user deletions
        ->name('users.delete');

    // Product Management Routes
    Route::resource('products', AdminProductController::class)
        ->middleware(['secure.upload']); // Secure file uploads for product images
    Route::patch('products/{product}/toggle-featured', [AdminProductController::class, 'toggleFeatured'])->name('products.toggle-featured');
    Route::patch('products/{product}/update-status', [AdminProductController::class, 'updateStatus'])->name('products.update-status');

    // Order Management Routes
    Route::get('/orders', [AdminOrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{order}', [AdminOrderController::class, 'show'])->name('orders.show');
    Route::patch('/orders/{order}/status', [AdminOrderController::class, 'updateStatus'])->name('orders.update-status');

    // Rental Management Routes
    Route::resource('rentals', AdminRentalController::class);
    Route::patch('/rentals/{rental}/status', [AdminRentalController::class, 'updateStatus'])->name('rentals.update-status');
    Route::get('/rental-calendar', [AdminRentalController::class, 'calendar'])->name('rentals.calendar');
});

// Customer Profile Routes
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
