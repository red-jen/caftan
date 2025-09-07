<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = Product::with([])
            ->latest()
            ->paginate(12);

        $stats = [
            'total_products' => Product::count(),
            'active_products' => Product::active()->count(),
            'featured_products' => Product::featured()->count(),
            'draft_products' => Product::where('status', 'draft')->count(),
        ];

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'stats' => $stats,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Products/Create', [
            'categories' => $this->getCategories(),
            'sizes' => $this->getAvailableSizes(),
            'colors' => $this->getAvailableColors(),
            'materials' => $this->getAvailableMaterials(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'detailed_description' => 'nullable|string',
            'sale_price' => 'required|numeric|min:0',
            'rental_price' => 'nullable|numeric|min:0',
            'category' => 'required|in:royal,traditional,modern,bridal,casual',
            'status' => 'required|in:active,inactive,draft',
            'colors' => 'nullable|array',
            'sizes' => 'nullable|array',
            'materials' => 'nullable|array',
            'stock_quantity' => 'required|integer|min:0',
            'weight' => 'nullable|numeric|min:0',
            'care_instructions' => 'nullable|string',
            'tags' => 'nullable|array',
            'is_featured' => 'boolean',
            'is_rental' => 'boolean',
            'rental_days' => 'nullable|integer|min:1',
            'security_deposit' => 'nullable|numeric|min:0',
            'images' => 'nullable|array',
            'images.*' => 'file|image|max:2048',
            'main_image_index' => 'nullable|integer',
        ]);

        // Generate SKU
        $validated['sku'] = $this->generateSKU($validated['name']);

        // Handle image uploads
        $imagePaths = [];
        $mainImage = null;

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $index => $image) {
                $path = $image->store('products', 'public');
                $imagePaths[] = $path;

                // Set main image
                if ($index == $request->main_image_index || empty($mainImage)) {
                    $mainImage = $path;
                }
            }
        }

        $validated['images'] = $imagePaths;
        $validated['main_image'] = $mainImage;

        $product = Product::create($validated);

        return redirect()->route('admin.products.show', $product)
            ->with('success', 'Product created successfully!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return Inertia::render('Admin/Products/Show', [
            'product' => $product,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        return Inertia::render('Admin/Products/Edit', [
            'product' => $product,
            'categories' => $this->getCategories(),
            'sizes' => $this->getAvailableSizes(),
            'colors' => $this->getAvailableColors(),
            'materials' => $this->getAvailableMaterials(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'detailed_description' => 'nullable|string',
            'sale_price' => 'required|numeric|min:0',
            'rental_price' => 'nullable|numeric|min:0',
            'category' => 'required|in:royal,traditional,modern,bridal,casual',
            'status' => 'required|in:active,inactive,draft',
            'colors' => 'nullable|array',
            'sizes' => 'nullable|array',
            'materials' => 'nullable|array',
            'stock_quantity' => 'required|integer|min:0',
            'weight' => 'nullable|numeric|min:0',
            'care_instructions' => 'nullable|string',
            'tags' => 'nullable|array',
            'is_featured' => 'boolean',
            'is_rental' => 'boolean',
            'rental_days' => 'nullable|integer|min:1',
            'security_deposit' => 'nullable|numeric|min:0',
            'new_images' => 'nullable|array',
            'new_images.*' => 'file|image|max:2048',
            'main_image_index' => 'nullable|integer',
            'deleted_images' => 'nullable|array',
        ]);

        // Handle image uploads and deletions
        $currentImages = $product->images ?? [];

        // Remove deleted images
        if ($request->deleted_images) {
            foreach ($request->deleted_images as $deletedImage) {
                if (($key = array_search($deletedImage, $currentImages)) !== false) {
                    unset($currentImages[$key]);
                    Storage::disk('public')->delete($deletedImage);
                }
            }
            $currentImages = array_values($currentImages);
        }

        // Add new images
        if ($request->hasFile('new_images')) {
            foreach ($request->file('new_images') as $image) {
                $path = $image->store('products', 'public');
                $currentImages[] = $path;
            }
        }

        $validated['images'] = $currentImages;

        // Update main image
        if (isset($validated['main_image_index']) && isset($currentImages[$validated['main_image_index']])) {
            $validated['main_image'] = $currentImages[$validated['main_image_index']];
        } elseif (!empty($currentImages)) {
            $validated['main_image'] = $currentImages[0];
        }

        unset($validated['new_images'], $validated['deleted_images'], $validated['main_image_index']);

        $product->update($validated);

        return redirect()->route('admin.products.show', $product)
            ->with('success', 'Product updated successfully!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        // Delete associated images
        if ($product->images) {
            foreach ($product->images as $image) {
                Storage::disk('public')->delete($image);
            }
        }

        $product->delete();

        return redirect()->route('admin.products.index')
            ->with('success', 'Product deleted successfully!');
    }

    /**
     * Toggle featured status
     */
    public function toggleFeatured(Product $product)
    {
        $product->update(['is_featured' => !$product->is_featured]);

        return back()->with('success', 'Product featured status updated!');
    }

    /**
     * Quick status update
     */
    public function updateStatus(Request $request, Product $product)
    {
        $request->validate([
            'status' => 'required|in:active,inactive,draft'
        ]);

        $product->update(['status' => $request->status]);

        return back()->with('success', 'Product status updated!');
    }

    /**
     * Generate unique SKU
     */
    private function generateSKU($name)
    {
        $base = strtoupper(Str::slug(Str::limit($name, 10, ''), ''));
        $base = preg_replace('/[^A-Z0-9]/', '', $base);

        if (strlen($base) < 3) {
            $base = 'CFT' . $base;
        }

        $sku = $base;
        $counter = 1;

        while (Product::where('sku', $sku)->exists()) {
            $sku = $base . str_pad($counter, 3, '0', STR_PAD_LEFT);
            $counter++;
        }

        return $sku;
    }

    /**
     * Get available categories
     */
    private function getCategories()
    {
        return [
            ['value' => 'royal', 'label' => 'Royal Collection'],
            ['value' => 'traditional', 'label' => 'Traditional'],
            ['value' => 'modern', 'label' => 'Modern'],
            ['value' => 'bridal', 'label' => 'Bridal'],
            ['value' => 'casual', 'label' => 'Casual'],
        ];
    }

    /**
     * Get available sizes
     */
    private function getAvailableSizes()
    {
        return ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'];
    }

    /**
     * Get available colors
     */
    private function getAvailableColors()
    {
        return [
            ['value' => 'black', 'label' => 'Black', 'hex' => '#000000'],
            ['value' => 'white', 'label' => 'White', 'hex' => '#FFFFFF'],
            ['value' => 'gold', 'label' => 'Gold', 'hex' => '#FFD700'],
            ['value' => 'silver', 'label' => 'Silver', 'hex' => '#C0C0C0'],
            ['value' => 'red', 'label' => 'Red', 'hex' => '#DC2626'],
            ['value' => 'blue', 'label' => 'Blue', 'hex' => '#2563EB'],
            ['value' => 'green', 'label' => 'Green', 'hex' => '#16A34A'],
            ['value' => 'purple', 'label' => 'Purple', 'hex' => '#9333EA'],
            ['value' => 'pink', 'label' => 'Pink', 'hex' => '#EC4899'],
            ['value' => 'brown', 'label' => 'Brown', 'hex' => '#92400E'],
            ['value' => 'beige', 'label' => 'Beige', 'hex' => '#D6D3D1'],
            ['value' => 'burgundy', 'label' => 'Burgundy', 'hex' => '#991B1B'],
        ];
    }

    /**
     * Get available materials
     */
    private function getAvailableMaterials()
    {
        return [
            'Silk',
            'Chiffon',
            'Satin',
            'Velvet',
            'Brocade',
            'Cotton',
            'Linen',
            'Georgette',
            'Crepe',
            'Taffeta',
            'Organza',
            'Tulle',
        ];
    }
}
