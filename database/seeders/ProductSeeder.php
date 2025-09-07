<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Royal Emerald Caftan',
                'sku' => 'REC-001',
                'description' => 'An exquisite caftan featuring intricate golden embroidery on emerald green silk. Perfect for special occasions and celebrations. This masterpiece showcases traditional Moroccan craftsmanship at its finest.',
                'category' => 'Traditional',
                'type' => 'Evening',
                'material' => 'Silk',
                'pattern' => 'Embroidered',
                'colors' => 'Emerald Green, Gold',
                'sizes' => 'S, M, L, XL',
                'sale_price' => 899.00,
                'rental_price' => 89.00,
                'stock_quantity' => 5,
                'occasion' => 'Wedding, Special Events',
                'care_instructions' => 'Dry clean only',
                'status' => 'active',
                'is_featured' => true,
                'images' => [],
                'main_image' => null,
            ],
            [
                'name' => 'Azure Dreams Kaftan',
                'sku' => 'ADK-002',
                'description' => 'A flowing kaftan in beautiful azure blue with silver thread work. Comfortable yet elegant, perfect for both casual and semi-formal occasions.',
                'category' => 'Modern',
                'type' => 'Casual',
                'material' => 'Cotton Blend',
                'pattern' => 'Geometric',
                'colors' => 'Azure Blue, Silver',
                'sizes' => 'M, L, XL',
                'sale_price' => 459.00,
                'rental_price' => 45.00,
                'stock_quantity' => 8,
                'occasion' => 'Casual, Beach',
                'care_instructions' => 'Machine wash cold',
                'status' => 'active',
                'is_featured' => false,
                'images' => [],
                'main_image' => null,
            ],
            [
                'name' => 'Sunset Moroccan Caftan',
                'sku' => 'SMC-003',
                'description' => 'Inspired by Moroccan sunsets, this caftan features warm orange and red tones with traditional Berber patterns. A true work of art that celebrates Moroccan heritage.',
                'category' => 'Traditional',
                'type' => 'Ceremonial',
                'material' => 'Brocade',
                'pattern' => 'Berber',
                'colors' => 'Orange, Red, Gold',
                'sizes' => 'S, M, L',
                'sale_price' => 1299.00,
                'rental_price' => 129.00,
                'stock_quantity' => 3,
                'occasion' => 'Ceremonies, Cultural Events',
                'care_instructions' => 'Professional dry clean',
                'status' => 'active',
                'is_featured' => true,
                'images' => [],
                'main_image' => null,
            ],
            [
                'name' => 'Midnight Garden Caftan',
                'sku' => 'MGC-004',
                'description' => 'Elegant black caftan adorned with floral embroidery in silver and purple threads. Perfect for evening events and formal gatherings.',
                'category' => 'Modern',
                'type' => 'Evening',
                'material' => 'Velvet',
                'pattern' => 'Floral',
                'colors' => 'Black, Silver, Purple',
                'sizes' => 'M, L, XL, XXL',
                'sale_price' => 749.00,
                'rental_price' => 74.00,
                'stock_quantity' => 6,
                'occasion' => 'Evening, Formal',
                'care_instructions' => 'Dry clean only',
                'status' => 'active',
                'is_featured' => false,
                'images' => [],
                'main_image' => null,
            ],
            [
                'name' => 'Desert Rose Kaftan',
                'sku' => 'DRK-005',
                'description' => 'Light and airy kaftan in dusty rose with delicate beadwork. Perfect for daytime events and summer gatherings.',
                'category' => 'Contemporary',
                'type' => 'Daytime',
                'material' => 'Chiffon',
                'pattern' => 'Beaded',
                'colors' => 'Dusty Rose, Cream',
                'sizes' => 'S, M, L',
                'sale_price' => 589.00,
                'rental_price' => 58.00,
                'stock_quantity' => 10,
                'occasion' => 'Brunch, Garden Party',
                'care_instructions' => 'Hand wash or dry clean',
                'status' => 'active',
                'is_featured' => false,
                'images' => [],
                'main_image' => null,
            ],
            [
                'name' => 'Golden Mirage Caftan',
                'sku' => 'GMC-006',
                'description' => 'Luxurious golden caftan with intricate metallic threadwork. This statement piece is perfect for making an unforgettable impression.',
                'category' => 'Luxury',
                'type' => 'Evening',
                'material' => 'Silk Brocade',
                'pattern' => 'Metallic',
                'colors' => 'Gold, Bronze',
                'sizes' => 'M, L, XL',
                'sale_price' => 1799.00,
                'rental_price' => 179.00,
                'stock_quantity' => 2,
                'occasion' => 'Gala, Red Carpet',
                'care_instructions' => 'Professional care only',
                'status' => 'active',
                'is_featured' => true,
                'images' => [],
                'main_image' => null,
            ],
        ];

        foreach ($products as $productData) {
            Product::create($productData);
        }
    }
}
