<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;

class RentalProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $rentalProducts = [
            [
                'name' => 'Royal Golden Caftan',
                'description' => 'Luxurious golden caftan with intricate embroidery perfect for special occasions and weddings.',
                'detailed_description' => 'This exquisite royal golden caftan features hand-embroidered gold thread work in traditional Moroccan patterns. Made from premium silk fabric, it includes intricate beadwork and sequin details that catch the light beautifully. Perfect for weddings, formal events, and special celebrations.',
                'sale_price' => 599.99,
                'rental_price' => 89.99,
                'security_deposit' => 250.00,
                'sku' => 'RGC001',
                'category' => 'royal',
                'type' => 'caftan',
                'status' => 'active',
                'colors' => json_encode(['gold', 'cream', 'white']),
                'sizes' => json_encode(['S', 'M', 'L', 'XL', 'XXL']),
                'material' => 'Premium Silk',
                'pattern' => 'Traditional Moroccan',
                'occasion' => 'Wedding, Formal Events',
                'images' => json_encode([]),
                'main_image' => null,
                'stock_quantity' => 5,
                'weight' => 1.5,
                'dimensions' => json_encode(['length' => '62 inches', 'bust' => 'adjustable', 'sleeve_length' => '26 inches']),
                'care_instructions' => 'Dry clean only. Handle with care. Store on padded hangers.',
                'tags' => json_encode(['luxury', 'wedding', 'traditional', 'embroidered']),
                'is_featured' => true,
                'is_rental' => true,
                'rental_days' => null,
            ],
            [
                'name' => 'Elegant Black Takchita',
                'description' => 'Sophisticated black takchita with silver embellishments, ideal for evening events and formal occasions.',
                'detailed_description' => 'This stunning black takchita features a two-piece design with a fitted kaftan underneath and a flowing outer layer. Silver thread embroidery creates geometric patterns across the bodice, while delicate beadwork adds sparkle to the sleeves and hem.',
                'sale_price' => 749.99,
                'rental_price' => 99.99,
                'security_deposit' => 300.00,
                'sku' => 'EBT002',
                'category' => 'takchita',
                'type' => 'takchita',
                'status' => 'active',
                'colors' => json_encode(['black', 'silver', 'navy']),
                'sizes' => json_encode(['S', 'M', 'L', 'XL']),
                'material' => 'Silk Velvet',
                'pattern' => 'Geometric Silver',
                'occasion' => 'Evening Events, Formal',
                'images' => json_encode([]),
                'main_image' => null,
                'stock_quantity' => 3,
                'weight' => 2.0,
                'dimensions' => json_encode(['length' => '64 inches', 'bust' => 'adjustable', 'sleeve_length' => '24 inches']),
                'care_instructions' => 'Professional dry cleaning only. Avoid moisture. Store flat or on wide hangers.',
                'tags' => json_encode(['elegant', 'evening', 'formal', 'takchita']),
                'is_featured' => true,
                'is_rental' => true,
                'rental_days' => null,
            ],
            [
                'name' => 'Moroccan Blue Kaftan',
                'description' => 'Beautiful royal blue kaftan with traditional motifs, perfect for cultural events and celebrations.',
                'detailed_description' => 'This royal blue kaftan showcases traditional Moroccan craftsmanship with intricate embroidery in gold and white threads. The flowing design provides comfort while maintaining elegance, making it perfect for cultural celebrations and traditional events.',
                'sale_price' => 449.99,
                'rental_price' => 69.99,
                'security_deposit' => 200.00,
                'sku' => 'MBK003',
                'category' => 'traditional',
                'type' => 'kaftan',
                'status' => 'active',
                'colors' => json_encode(['royal-blue', 'navy', 'teal']),
                'sizes' => json_encode(['S', 'M', 'L', 'XL', 'XXL']),
                'material' => 'Cotton Silk Blend',
                'pattern' => 'Traditional Motifs',
                'occasion' => 'Cultural Events, Celebrations',
                'images' => json_encode([]),
                'main_image' => null,
                'stock_quantity' => 7,
                'weight' => 1.2,
                'dimensions' => json_encode(['length' => '58 inches', 'bust' => 'adjustable', 'sleeve_length' => '22 inches']),
                'care_instructions' => 'Machine wash cold on gentle cycle. Air dry. Iron on low heat.',
                'tags' => json_encode(['traditional', 'cultural', 'comfortable', 'affordable']),
                'is_featured' => false,
                'is_rental' => true,
                'rental_days' => null,
            ],
            [
                'name' => 'Luxury Red Moroccan Dress',
                'description' => 'Stunning red Moroccan dress with gold accents, perfect for special occasions and photo shoots.',
                'detailed_description' => 'This magnificent red Moroccan dress features rich burgundy fabric adorned with gold thread embroidery and delicate beadwork. The fitted bodice and flowing skirt create a flattering silhouette, while the intricate details showcase traditional Moroccan artistry.',
                'sale_price' => 899.99,
                'rental_price' => 119.99,
                'security_deposit' => 350.00,
                'sku' => 'LRD004',
                'category' => 'luxury',
                'type' => 'dress',
                'status' => 'active',
                'colors' => json_encode(['burgundy', 'red', 'maroon']),
                'sizes' => json_encode(['XS', 'S', 'M', 'L', 'XL']),
                'material' => 'Premium Brocade',
                'pattern' => 'Gold Baroque',
                'occasion' => 'Special Events, Photo Shoots',
                'images' => json_encode([]),
                'main_image' => null,
                'stock_quantity' => 2,
                'weight' => 2.5,
                'dimensions' => json_encode(['length' => '60 inches', 'bust' => '32-42 inches', 'sleeve_length' => '18 inches']),
                'care_instructions' => 'Professional dry cleaning only. Handle embroidery with extreme care.',
                'tags' => json_encode(['luxury', 'photo-shoot', 'special-occasion', 'premium']),
                'is_featured' => true,
                'is_rental' => true,
                'rental_days' => null,
            ]
        ];

        foreach ($rentalProducts as $productData) {
            Product::create($productData);
        }
    }
}
