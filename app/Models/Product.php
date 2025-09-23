<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'detailed_description',
        'sale_price',
        'rental_price',
        'sku',
        'category',
        'type',
        'status',
        'colors',
        'sizes',
        'material',
        'pattern',
        'occasion',
        'images',
        'main_image',
        'stock_quantity',
        'weight',
        'dimensions',
        'care_instructions',
        'tags',
        'is_featured',
        'is_rental',
        'rental_days',
        'security_deposit',
    ];

    /**
     * The attributes that should be guarded from mass assignment.
     * These are sensitive fields that should not be mass assignable.
     */
    protected $guarded = [
        'id',
        'created_at',
        'updated_at',
    ];

    protected $casts = [
        'colors' => 'array',
        'sizes' => 'array',
        'images' => 'array',
        'dimensions' => 'array',
        'tags' => 'array',
        'is_featured' => 'boolean',
        'is_rental' => 'boolean',
        'sale_price' => 'decimal:2',
        'rental_price' => 'decimal:2',
        'weight' => 'decimal:2',
        'security_deposit' => 'decimal:2',
    ];

    /**
     * Get the main image URL
     */
    public function getMainImageUrlAttribute()
    {
        return $this->main_image ? asset('storage/' . $this->main_image) : null;
    }

    /**
     * Get all image URLs
     */
    public function getImageUrlsAttribute()
    {
        if (!$this->images) return [];

        return collect($this->images)->map(function ($image) {
            return asset('storage/' . $image);
        })->toArray();
    }

    /**
     * Check if product is in stock
     */
    public function isInStock()
    {
        return $this->stock_quantity > 0;
    }

    /**
     * Check if product is active
     */
    public function isActive()
    {
        return $this->status === 'active';
    }

    /**
     * Get formatted price
     */
    public function getFormattedPriceAttribute()
    {
        return '$' . number_format($this->sale_price, 2);
    }

    /**
     * Alias for sale_price to maintain compatibility
     */
    public function getPriceAttribute()
    {
        return $this->sale_price;
    }

    /**
     * Get formatted rental price
     */
    public function getFormattedRentalPriceAttribute()
    {
        return $this->rental_price ? '$' . number_format($this->rental_price, 2) : null;
    }

    /**
     * Scope for active products
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Scope for featured products
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope for products by category
     */
    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Get category display name
     */
    public function getCategoryDisplayAttribute()
    {
        return ucfirst($this->category);
    }

    /**
     * Get status badge color
     */
    public function getStatusColorAttribute()
    {
        return match ($this->status) {
            'active' => 'green',
            'inactive' => 'red',
            'draft' => 'yellow',
            default => 'gray'
        };
    }
}
