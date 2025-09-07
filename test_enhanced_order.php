<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';

// Set up the application
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    // Get a product for testing
    $product = App\Models\Product::first();
    $user = App\Models\User::first();

    if (!$product || !$user) {
        echo "Missing product or user data\n";
        exit;
    }

    echo "Testing enhanced order creation with detailed product selection...\n";
    echo "Product: {$product->name}\n";
    echo "User: {$user->name}\n\n";

    // Simulate detailed cart item with all selection info
    $cartItems = [
        [
            'product_id' => $product->id,
            'quantity' => 2,
            'price' => 150.00,
            'type' => 'rent',
            'rental_days' => 7,
            'size' => 'L',
            'color' => 'Blue',
            'rental_price' => 150.00,
            'total_price' => 1050.00
        ],
        [
            'product_id' => $product->id,
            'quantity' => 1,
            'price' => 200.00,
            'type' => 'buy',
            'rental_days' => null,
            'size' => 'M',
            'color' => 'Red',
            'rental_price' => null,
            'total_price' => 200.00
        ]
    ];

    // Create order data
    $orderData = [
        'user_id' => $user->id,
        'order_number' => 'ENHANCED-' . date('Ymd') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT),
        'status' => 'pending',
        'total_amount' => 1250.00,
        'customer_notes' => 'Enhanced order with detailed product selection info',
        'customer_info' => [
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'phone' => '+1-555-0123',
            'address' => '123 Enhanced Order Street, DetailCity, DC 12345'
        ],
        'order_type' => 'purchase', // Mixed orders are classified as purchase
        'admin_notes' => 'Mixed order containing both purchase and rental items',
        'rental_start_date' => now()->addDay()->toDateString(),
        'rental_end_date' => now()->addDays(8)->toDateString(),
        'security_deposit' => 210.00,
    ];

    echo "Creating order with enhanced data...\n";
    $order = App\Models\Order::create($orderData);
    echo "✅ Order created successfully! ID: {$order->id}\n\n";

    // Create order items with detailed selection info
    foreach ($cartItems as $item) {
        $productOptions = [
            'type' => $item['type'],
            'size' => $item['size'],
            'color' => $item['color'],
            'rental_days' => $item['rental_days'],
            'rental_price' => $item['rental_price'],
            'purchase_price' => ($item['type'] === 'buy') ? $item['price'] : null,
            'total_price' => $item['total_price'],
            'product_sku' => $product->sku,
            'product_category' => $product->category,
            'selection_details' => [
                'is_rental_item' => $item['type'] === 'rent',
                'selected_at' => now()->toISOString(),
                'price_at_time' => $item['price'],
            ]
        ];

        $orderItem = App\Models\OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $item['product_id'],
            'product_name' => $product->name,
            'quantity' => $item['quantity'],
            'price' => $item['price'],
            'product_image' => $product->main_image,
            'product_options' => $productOptions,
        ]);

        echo "✅ Order item created with detailed options:\n";
        echo "   - Type: {$item['type']}\n";
        echo "   - Color: {$item['color']}\n";
        echo "   - Size: {$item['size']}\n";
        echo "   - Price: \${$item['price']}\n";
        if ($item['type'] === 'rent') {
            echo "   - Rental Days: {$item['rental_days']}\n";
        }
        echo "\n";
    }

    // Retrieve and display the complete order
    $completeOrder = App\Models\Order::with('orderItems')->find($order->id);

    echo "📋 Complete Order Details:\n";
    echo json_encode($completeOrder->toArray(), JSON_PRETTY_PRINT);
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}
