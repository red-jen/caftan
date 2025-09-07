<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the homepage with Moroccan Caftan landing page
     */
    public function index()
    {
        // Get featured products from database
        $featuredProducts = \App\Models\Product::where('status', 'active')
            ->where('is_featured', true)
            ->take(3)
            ->get();

        // Get basic stats
        $stats = [
            'total_products' => \App\Models\Product::where('status', 'active')->count(),
            'featured_products' => \App\Models\Product::where('status', 'active')->where('is_featured', true)->count(),
        ];

        return Inertia::render('Home', [
            'featuredProducts' => $featuredProducts,
            'stats' => $stats,
        ]);
    }

    /**
     * Get featured caftan products
     */
    private function getFeaturedProducts()
    {
        return [
            [
                'id' => 1,
                'name' => 'Royal Emerald Caftan',
                'description' => 'Luxurious silk caftan with traditional Moroccan embroidery',
                'price' => 299.99,
                'image' => '/images/caftans/royal-emerald.jpg',
                'category' => 'Royal Collection'
            ],
            [
                'id' => 2,
                'name' => 'Golden Sunset Kaftan',
                'description' => 'Elegant chiffon kaftan perfect for special occasions',
                'price' => 249.99,
                'image' => '/images/caftans/golden-sunset.jpg',
                'category' => 'Evening Wear'
            ],
            [
                'id' => 3,
                'name' => 'Traditional Berber Design',
                'description' => 'Authentic Berber patterns on premium cotton',
                'price' => 189.99,
                'image' => '/images/caftans/berber-traditional.jpg',
                'category' => 'Traditional'
            ],
        ];
    }

    /**
     * Get hero slider content
     */
    private function getHeroSlides()
    {
        return [
            [
                'title' => 'Exquisite Moroccan Caftans',
                'subtitle' => 'Handcrafted with Traditional Artistry',
                'description' => 'Experience the luxury of authentic Moroccan caftans, each piece telling a story of centuries-old craftsmanship and timeless elegance.',
                'image' => '/images/hero/slide-1.jpg',
                'cta_text' => 'Shop Collection',
                'cta_link' => '/collection'
            ],
            [
                'title' => 'Royal Collection',
                'subtitle' => 'Fit for Moroccan Royalty',
                'description' => 'Discover our premium collection featuring intricate embroidery, luxurious fabrics, and designs inspired by Moroccan palaces.',
                'image' => '/images/hero/slide-2.jpg',
                'cta_text' => 'View Royal Collection',
                'cta_link' => '/collection/royal'
            ],
            [
                'title' => 'Modern Elegance',
                'subtitle' => 'Contemporary Designs with Classic Soul',
                'description' => 'Where traditional Moroccan artistry meets modern fashion sensibilities for today\'s sophisticated woman.',
                'image' => '/images/hero/slide-3.jpg',
                'cta_text' => 'Explore Modern Designs',
                'cta_link' => '/collection/modern'
            ]
        ];
    }

    /**
     * Get customer testimonials
     */
    private function getTestimonials()
    {
        return [
            [
                'name' => 'Amina Hassan',
                'location' => 'Casablanca, Morocco',
                'rating' => 5,
                'comment' => 'The quality and craftsmanship are absolutely stunning. I felt like royalty wearing my QeftAN caftan.',
                'image' => '/images/testimonials/amina.jpg'
            ],
            [
                'name' => 'Sarah Johnson',
                'location' => 'New York, USA',
                'rating' => 5,
                'comment' => 'Ordered for a special event and received so many compliments. The fabric and embroidery are exquisite.',
                'image' => '/images/testimonials/sarah.jpg'
            ],
            [
                'name' => 'Fatima Al-Zahra',
                'location' => 'Dubai, UAE',
                'rating' => 5,
                'comment' => 'Authentic Moroccan design with modern comfort. QeftAN truly understands luxury fashion.',
                'image' => '/images/testimonials/fatima.jpg'
            ],
        ];
    }

    /**
     * Display the about page
     */
    public function about()
    {
        return Inertia::render('About', [
            'company_story' => $this->getCompanyStory(),
            'artisans' => $this->getArtisans(),
        ]);
    }

    /**
     * Display the collection page
     */
    public function collection(Request $request)
    {
        $category = $request->get('category', 'all');

        return Inertia::render('Collection', [
            'products' => $this->getProducts($category),
            'categories' => $this->getCategories(),
            'current_category' => $category,
        ]);
    }

    /**
     * Get company story for about page
     */
    private function getCompanyStory()
    {
        return [
            'title' => 'Our Heritage',
            'description' => 'QeftAN was born from a passion for preserving the rich heritage of Moroccan fashion while making it accessible to the modern world.',
            'founded' => 2020,
            'location' => 'Fez, Morocco',
            'mission' => 'To share the beauty and elegance of traditional Moroccan caftans with the world, supporting local artisans and preserving cultural craftsmanship.',
        ];
    }

    /**
     * Get artisan information
     */
    private function getArtisans()
    {
        return [
            [
                'name' => 'Master Hassan Benjelloun',
                'specialty' => 'Traditional Embroidery',
                'experience' => '35 years',
                'location' => 'Fez, Morocco',
                'image' => '/images/artisans/hassan.jpg'
            ],
            [
                'name' => 'Lalla Aicha Tazi',
                'specialty' => 'Silk Weaving',
                'experience' => '28 years',
                'location' => 'Salé, Morocco',
                'image' => '/images/artisans/aicha.jpg'
            ],
        ];
    }

    /**
     * Get products for collection page
     */
    private function getProducts($category = 'all')
    {
        // This would typically fetch from database
        $allProducts = [
            // Royal Collection - Inspired by your stunning black caftan image
            [
                'id' => 1,
                'name' => 'Takchitas Royal Black',
                'description' => 'Exquisite black silk caftan with intricate gold embroidery and traditional Moroccan patterns',
                'price' => 450.99,
                'image' => '/images/caftans/takchitas-black.jpg',
                'category' => 'royal',
                'colors' => ['black', 'gold', 'navy'],
                'sizes' => ['S', 'M', 'L', 'XL', 'XXL'],
                'in_stock' => true,
                'featured' => true,
                'materials' => ['Premium Silk', 'Gold Thread Embroidery', 'Hand-sewn Details']
            ],
            [
                'id' => 2,
                'name' => 'Palace Golden Luxury',
                'description' => 'Rich golden caftan with traditional geometric patterns and pearl details',
                'price' => 399.99,
                'image' => '/images/caftans/palace-golden.jpg',
                'category' => 'royal',
                'colors' => ['gold', 'amber', 'bronze'],
                'sizes' => ['S', 'M', 'L', 'XL'],
                'in_stock' => true,
                'featured' => false,
                'materials' => ['Silk Brocade', 'Pearl Embellishments', 'Traditional Trim']
            ],
            [
                'id' => 3,
                'name' => 'Royal Emerald Heritage',
                'description' => 'Luxurious emerald silk caftan with silver thread embroidery',
                'price' => 379.99,
                'image' => '/images/caftans/royal-emerald.jpg',
                'category' => 'royal',
                'colors' => ['emerald', 'silver', 'forest-green'],
                'sizes' => ['S', 'M', 'L', 'XL'],
                'in_stock' => true,
                'featured' => false,
                'materials' => ['Premium Silk', 'Silver Thread', 'Hand Embroidery']
            ],
            // Traditional Collection
            [
                'id' => 4,
                'name' => 'Berber Sunset',
                'description' => 'Traditional Berber patterns in warm terracotta with authentic tribal motifs',
                'price' => 189.99,
                'image' => '/images/caftans/berber-sunset.jpg',
                'category' => 'traditional',
                'colors' => ['terracotta', 'rust', 'amber'],
                'sizes' => ['S', 'M', 'L', 'XL'],
                'in_stock' => true,
                'featured' => false,
                'materials' => ['Cotton Blend', 'Natural Dyes', 'Tribal Embroidery']
            ],
            [
                'id' => 5,
                'name' => 'Atlas Mountain Blue',
                'description' => 'Deep blue caftan with traditional Atlas mountain patterns',
                'price' => 229.99,
                'image' => '/images/caftans/atlas-blue.jpg',
                'category' => 'traditional',
                'colors' => ['deep-blue', 'indigo', 'silver'],
                'sizes' => ['S', 'M', 'L', 'XL'],
                'in_stock' => true,
                'featured' => false,
                'materials' => ['Traditional Cotton', 'Indigo Dye', 'Silver Accents']
            ],
            // Modern Collection
            [
                'id' => 6,
                'name' => 'Contemporary Elegance',
                'description' => 'Modern minimalist design with subtle Moroccan influences',
                'price' => 219.99,
                'image' => '/images/caftans/contemporary-white.jpg',
                'category' => 'modern',
                'colors' => ['white', 'cream', 'pearl'],
                'sizes' => ['XS', 'S', 'M', 'L', 'XL'],
                'in_stock' => true,
                'featured' => false,
                'materials' => ['Chiffon', 'Minimal Embroidery', 'Contemporary Cut']
            ],
            [
                'id' => 7,
                'name' => 'Urban Chic Black',
                'description' => 'Sleek black caftan perfect for modern occasions',
                'price' => 259.99,
                'image' => '/images/caftans/urban-black.jpg',
                'category' => 'modern',
                'colors' => ['black', 'charcoal', 'silver'],
                'sizes' => ['XS', 'S', 'M', 'L', 'XL'],
                'in_stock' => true,
                'featured' => false,
                'materials' => ['Premium Jersey', 'Subtle Beading', 'Modern Silhouette']
            ],
            [
                'id' => 8,
                'name' => 'Fusion Rose Gold',
                'description' => 'Contemporary rose gold caftan with geometric patterns',
                'price' => 289.99,
                'image' => '/images/caftans/fusion-rose-gold.jpg',
                'category' => 'modern',
                'colors' => ['rose-gold', 'blush', 'copper'],
                'sizes' => ['XS', 'S', 'M', 'L', 'XL'],
                'in_stock' => true,
                'featured' => true,
                'materials' => ['Satin Blend', 'Rose Gold Thread', 'Geometric Design']
            ]
        ];

        if ($category === 'all') {
            return $allProducts;
        }

        return array_filter($allProducts, function ($product) use ($category) {
            return $product['category'] === $category;
        });
    }

    /**
     * Get product categories
     */
    private function getCategories()
    {
        return [
            ['slug' => 'all', 'name' => 'All Collections', 'count' => 8],
            ['slug' => 'royal', 'name' => 'Royal Collection', 'count' => 3],
            ['slug' => 'traditional', 'name' => 'Traditional', 'count' => 2],
            ['slug' => 'modern', 'name' => 'Modern', 'count' => 3],
        ];
    }
}
