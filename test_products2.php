<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';

// Set up the application
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    $products = App\Models\Product::all();
    echo "Products in database:\n";
    if ($products->count() > 0) {
        echo json_encode($products->first()->toArray(), JSON_PRETTY_PRINT);
    } else {
        echo "No products found\n";
    }
    echo "\n\nTotal products: " . $products->count() . "\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
