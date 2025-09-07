<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\User;
use App\Models\Product;

class OrderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get some users and products
        $users = User::where('role', 'customer')->get();
        $products = Product::where('status', 'active')->get();

        if ($users->isEmpty() || $products->isEmpty()) {
            $this->command->info('No users or products found. Please seed users and products first.');
            return;
        }

        // Create sample orders
        $orderStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'delivered'];

        for ($i = 1; $i <= 10; $i++) {
            $user = $users->random();
            $status = $orderStatuses[array_rand($orderStatuses)];

            // Create order
            $order = Order::create([
                'user_id' => $user->id,
                'order_number' => 'QFT-' . str_pad($i, 6, '0', STR_PAD_LEFT),
                'total_amount' => 0, // Will calculate later
                'status' => $status,
                'customer_info' => [
                    'phone' => '+212 6' . rand(10000000, 99999999),
                    'address' => 'Sample Address ' . $i . ', Neighborhood, City',
                    'city' => ['Casablanca', 'Rabat', 'Marrakech', 'Fes', 'Tangier'][array_rand(['Casablanca', 'Rabat', 'Marrakech', 'Fes', 'Tangier'])]
                ],
                'notes' => $i % 3 === 0 ? 'Special delivery instructions for this order.' : null,
                'rental_start_date' => $i % 4 === 0 ? now()->addDays(rand(1, 30)) : null,
                'rental_end_date' => $i % 4 === 0 ? now()->addDays(rand(35, 60)) : null,
                'created_at' => now()->subDays(rand(0, 30)),
                'updated_at' => now()->subDays(rand(0, 10)),
            ]);

            // Add 1-3 items to each order
            $itemCount = rand(1, 3);
            $totalAmount = 0;

            for ($j = 1; $j <= $itemCount; $j++) {
                $product = $products->random();
                $quantity = rand(1, 2);
                $price = $product->price;
                $subtotal = $price * $quantity;
                $totalAmount += $subtotal;

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'price' => $price,
                    'quantity' => $quantity,
                    'product_options' => [
                        'is_rental' => $order->rental_start_date ? true : false,
                        'rental_dates' => $order->rental_start_date ? [
                            'start' => $order->rental_start_date,
                            'end' => $order->rental_end_date
                        ] : null
                    ],
                    'product_image' => $product->main_image,
                ]);
            }

            // Update order total
            $order->update(['total_amount' => $totalAmount]);
        }

        $this->command->info('Created 10 sample orders with items.');
    }
}
