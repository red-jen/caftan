<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Product;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Update existing products with rental prices
        $products = Product::all();

        foreach ($products as $product) {
            // Set rental price to 30% of sale price per day
            $rentalPrice = round($product->sale_price * 0.3, 2);

            $product->update([
                'rental_price' => $rentalPrice,
                'is_rental' => true,
                'rental_days' => 7, // Default 7 days rental period
                'security_deposit' => round($product->sale_price * 0.2, 2) // 20% security deposit
            ]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Reset rental fields
        Product::query()->update([
            'rental_price' => null,
            'is_rental' => false,
            'rental_days' => null,
            'security_deposit' => null
        ]);
    }
};
