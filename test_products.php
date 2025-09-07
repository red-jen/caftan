<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';

// Set up the application
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    $products = App\Models\Product::all(['id', 'name', 'price', 'sale_price']);
    echo "Products in database:\n";
    echo json_encode($products->toArray(), JSON_PRETTY_PRINT);
    echo "\n\nTotal products: " . $products->count() . "\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
