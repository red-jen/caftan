<?php

require 'vendor/autoload.php';
$app = require 'bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use App\Models\Product;
use App\Http\Controllers\ProductController;
use Illuminate\Http\Request;

echo "=== Testing Collection Data ===\n";

// Check all products and their statuses
echo "Total products: " . Product::count() . "\n";
echo "Product statuses:\n";
$statuses = Product::selectRaw('status, COUNT(*) as count')->groupBy('status')->get();
foreach ($statuses as $status) {
    echo "  " . ($status->status ?? 'NULL') . ": " . $status->count . "\n";
}

// Test products directly
$products = Product::where('status', 'active')->get();
echo "\nActive products count: " . $products->count() . "\n";

if ($products->count() > 0) {
    $first = $products->first();
    echo "First product:\n";
    echo "  ID: " . $first->id . "\n";
    echo "  Name: " . $first->name . "\n";
    echo "  Material: " . ($first->material ?? 'NULL') . "\n";
    echo "  Sale Price: " . ($first->sale_price ?? 'NULL') . "\n";
    echo "  Main Image: " . ($first->main_image ?? 'NULL') . "\n";
    echo "  Colors: " . (is_array($first->colors) ? implode(', ', $first->colors) : ($first->colors ?? 'NULL')) . "\n";
}

// Test the collection controller method
echo "\n=== Testing ProductController Collection Method ===\n";
try {
    $controller = new ProductController();
    $request = new Request();

    // Get the query directly instead of the Inertia response
    $query = Product::where('status', 'active');
    $processedProducts = $query->orderBy('is_featured', 'desc')
        ->orderBy('created_at', 'desc')
        ->get()
        ->map(function ($product) {
            return [
                'id' => $product->id,
                'name' => $product->name,
                'description' => $product->description,
                'category' => $product->category,
                'price' => $product->sale_price ?? $product->rental_price,
                'featured' => $product->is_featured,
                'in_stock' => $product->stock_quantity > 0,
                'colors' => is_array($product->colors) ? $product->colors : ['gold'],
                'materials' => $product->material ? [$product->material] : ['Silk'],
                'main_image' => $product->main_image,
                'main_image_url' => $product->main_image ? asset('storage/' . $product->main_image) : null,
                'images' => is_array($product->images) ? $product->images : [],
            ];
        });

    echo "Processed products count: " . $processedProducts->count() . "\n";

    if ($processedProducts->count() > 0) {
        $firstProcessed = $processedProducts->first();
        echo "First processed product:\n";
        echo "  ID: " . $firstProcessed['id'] . "\n";
        echo "  Name: " . $firstProcessed['name'] . "\n";
        echo "  Price: " . ($firstProcessed['price'] ?? 'NULL') . "\n";
        echo "  Materials: " . (is_array($firstProcessed['materials']) ? implode(', ', $firstProcessed['materials']) : 'NULL') . "\n";
        echo "  Colors: " . (is_array($firstProcessed['colors']) ? implode(', ', $firstProcessed['colors']) : 'NULL') . "\n";
        echo "  Main Image URL: " . ($firstProcessed['main_image_url'] ?? 'NULL') . "\n";
    }
} catch (Exception $e) {
    echo "Error testing controller: " . $e->getMessage() . "\n";
}

echo "\n=== Done ===\n";
