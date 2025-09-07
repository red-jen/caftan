<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Product;
use App\Models\Order;
use App\Models\OrderItem;

class TestOrderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get a customer user (non-admin)
        $customer = User::where('role', 'customer')->first();

        if (!$customer) {
            // Create a test customer if none exists
            $customer = User::create([
                'name' => 'John Doe',
                'email' => 'customer@test.com',
                'password' => bcrypt('password'),
                'role' => 'customer',
                'phone' => '+212 6XX XX XX XX',
                'city' => 'Casablanca',
                'address' => '123 Test Street, Casablanca, Morocco',
            ]);
        }

        // Get some products
        $products = Product::take(3)->get();

        if ($products->count() === 0) {
            echo "No products found. Please seed products first.\n";
            return;
        }

        // Create a test order
        $order = \App\Models\Order::create([
            'user_id' => $customer->id,
            'order_number' => \App\Models\Order::generateOrderNumber(),
            'total_amount' => 299.97, // Will recalculate based on items
            'status' => 'pending',
            'customer_info' => [
                'name' => $customer->name,
                'email' => $customer->email,
                'phone' => $customer->phone,
                'address' => $customer->address,
                'city' => $customer->city,
            ],
            'notes' => 'Test order created by seeder for admin panel testing',
        ]);

        // Add order items
        $totalAmount = 0;
        foreach ($products as $index => $product) {
            $quantity = $index + 1; // 1, 2, 3
            $price = $product->price;
            $subtotal = $price * $quantity;
            $totalAmount += $subtotal;

            \App\Models\OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $product->id,
                'product_name' => $product->name,
                'price' => $price,
                'quantity' => $quantity,
                'product_image' => $product->main_image,
                'product_options' => [
                    'is_rental' => false,
                    'rental_dates' => null,
                ]
            ]);
        }

        // Update the order total
        $order->update(['total_amount' => $totalAmount]);

        echo "Created test order #{$order->order_number} for customer {$customer->name}\n";
        echo "Order total: \${$totalAmount}\n";
        echo "Order items: {$products->count()}\n";
    }
}
