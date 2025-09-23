<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'order_number',
        'status',
        'total_amount',
        'customer_notes',
        'customer_info', // Make sure this is in your fillable
        'order_type',
        'rental_start_date',
        'rental_end_date',
        'security_deposit',
    ];

    /**
     * The attributes that should be guarded from mass assignment.
     * Admin-only fields that should not be mass assignable by regular users.
     */
    protected $guarded = [
        'id',
        'admin_notes', // Only admins should be able to set this
        'created_at',
        'updated_at',
        'confirmed_at',
        'ready_at',
        'completed_at',
    ];

    protected $casts = [
        'customer_info' => 'array',
        'total_amount' => 'decimal:2',
        'security_deposit' => 'decimal:2',
        'rental_start_date' => 'date',
        'rental_end_date' => 'date',
        'confirmed_at' => 'datetime',
        'ready_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    // Accessor for customer info
    public function getCustomerNameAttribute()
    {
        return $this->customer_info['name'] ?? null;
    }

    public function getCustomerEmailAttribute()
    {
        return $this->customer_info['email'] ?? null;
    }

    public function getCustomerPhoneAttribute()
    {
        return $this->customer_info['phone'] ?? null;
    }

    public function getCustomerAddressAttribute()
    {
        return $this->customer_info['address'] ?? null;
    }
}
