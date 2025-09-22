<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display a listing of products for customers
     */
    public function index(Request $request)
    {
        $query = Product::where('status', 'active');

        // Filter by category if provided
        if ($request->has('category') && $request->category) {
            $query->where('category', $request->category);
        }

        // Search functionality
        if ($request->has('search') && $request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                    ->orWhere('description', 'like', '%' . $request->search . '%')
                    ->orWhere('materials', 'like', '%' . $request->search . '%');
            });
        }

        // Sort options
        $sortBy = $request->get('sort', 'created_at');
        $sortOrder = $request->get('order', 'desc');

        if ($sortBy === 'price_low') {
            $query->orderBy('sale_price', 'asc');
        } elseif ($sortBy === 'price_high') {
            $query->orderBy('sale_price', 'desc');
        } elseif ($sortBy === 'featured') {
            $query->orderBy('is_featured', 'desc')->orderBy('created_at', 'desc');
        } else {
            $query->orderBy($sortBy, $sortOrder);
        }

        $products = $query->paginate(12)->withQueryString();

        // Get filter options
        $categories = Product::where('status', 'active')->distinct()->pluck('category')->filter();

        return Inertia::render('Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => $request->only(['category', 'search', 'sort', 'order'])
        ]);
    }

    /**
     * Display collection page with products
     */
    public function collection(Request $request, $category = null)
    {
        $query = Product::where('status', 'active');

        // Filter by category if provided
        if ($category) {
            $query->where('category', $category);
        }

        // Get products with additional data needed for collection view
        $products = $query->orderBy('is_featured', 'desc')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($product) {
                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'description' => $product->description,
                    'category' => $product->category,
                    'sale_price' => $product->sale_price,
                    'rental_price' => $product->rental_price,
                    'security_deposit' => $product->security_deposit,
                    'is_rental' => $product->is_rental,
                    'is_featured' => $product->is_featured,
                    'in_stock' => $product->stock_quantity > 0,
                    'colors' => is_array($product->colors) ? $product->colors : ['gold'],
                    'materials' => $product->material ? [$product->material] : ['Silk'],
                    'main_image' => $product->main_image,
                    'main_image_url' => $product->main_image ? asset('storage/' . $product->main_image) : null,
                    'images' => is_array($product->images) ? $product->images : [],
                ];
            });

        // Get categories with product counts
        $categories = collect([
            [
                'name' => 'All Products',
                'slug' => 'all',
                'count' => Product::where('status', 'active')->count()
            ]
        ]);

        $categoryStats = Product::where('status', 'active')
            ->selectRaw('category, COUNT(*) as count')
            ->groupBy('category')
            ->get();

        foreach ($categoryStats as $stat) {
            if ($stat->category) {
                $categories->push([
                    'name' => ucfirst($stat->category),
                    'slug' => $stat->category,
                    'count' => $stat->count
                ]);
            }
        }

        return Inertia::render('Collection', [
            'products' => $products,
            'categories' => $categories,
            'current_category' => $category ?? 'all'
        ]);
    }

    /**
     * Display the specified product
     */
    public function show(Product $product)
    {
        // Only show active products to public
        if ($product->status !== 'active') {
            abort(404);
        }

        // Get related products
        $relatedProducts = Product::where('status', 'active')
            ->where('id', '!=', $product->id)
            ->where('category', $product->category)
            ->limit(4)
            ->get();

        return Inertia::render('Products/Show', [
            'product' => $product,
            'relatedProducts' => $relatedProducts
        ]);
    }
}
