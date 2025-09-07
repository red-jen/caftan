<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';

// Set up the application
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    // Get the first product
    $product = App\Models\Product::first();

    if (!$product) {
        echo "No products found in database\n";
        exit;
    }

    echo "Using product: " . $product->name . " (ID: {$product->id})\n";
    echo "Sale price: {$product->sale_price}\n";

    // Get the first user (assuming there's at least one user)
    $user = App\Models\User::first();

    if (!$user) {
        echo "No users found in database\n";
        exit;
    }

    echo "Using user: " . $user->name . " (ID: {$user->id})\n";

    // Create a test order with all columns
    $orderData = [
        'user_id' => $user->id,
        'order_number' => 'TEST-' . date('Ymd') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT),
        'status' => 'pending',
        'total_amount' => $product->sale_price,
        'customer_notes' => 'This is a test order created via script - Updated',
        'admin_notes' => null,
        'customer_info' => [
            'name' => $user->name,
            'email' => $user->email,
            'phone' => '+1234567890',
            'address' => '123 Test Street, Test City, TC 12345'
        ],
        'order_type' => 'purchase',
        'rental_start_date' => null,
        'rental_end_date' => null,
        'security_deposit' => 0,
    ];

    echo "\nCreating order with data:\n";
    echo json_encode($orderData, JSON_PRETTY_PRINT);

    $order = App\Models\Order::create($orderData);

    echo "\n✅ Order created successfully!\n";
    echo "Order ID: {$order->id}\n";
    echo "Order Number: {$order->order_number}\n";

    // Create order item
    $orderItem = App\Models\OrderItem::create([
        'order_id' => $order->id,
        'product_id' => $product->id,
        'product_name' => $product->name,
        'quantity' => 1,
        'price' => $product->sale_price,
        'product_image' => $product->main_image,
        'product_options' => [
            'type' => 'buy',
            'color' => 'black',
            'size' => 'M'
        ],
    ]);

    echo "✅ Order item created successfully!\n";
    echo "Order Item ID: {$orderItem->id}\n";

    // Verify the order in database
    $savedOrder = App\Models\Order::with('orderItems')->find($order->id);
    echo "\n📋 Complete order details:\n";
    echo json_encode($savedOrder->toArray(), JSON_PRETTY_PRINT);
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
