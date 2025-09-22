<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Carbon\Carbon;

class Rental extends Model
{
    use HasFactory;
    
    protected $fillable = [
        'user_id',
        'product_id',
        'rental_code',
        'start_date',
        'end_date',
        'rental_days',
        'daily_rate',
        'total_amount',
        'security_deposit',
        'deposit_paid',
        'status',
        'customer_name',
        'customer_email',
        'customer_phone',
        'delivery_address',
        'special_instructions',
        'notes',
        'size_color_info',
        'confirmed_at',
        'delivered_at',
        'returned_at',
    ];
    
    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'confirmed_at' => 'datetime',
        'delivered_at' => 'datetime',
        'returned_at' => 'datetime',
        'size_color_info' => 'array',
        'daily_rate' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'security_deposit' => 'decimal:2',
        'deposit_paid' => 'decimal:2',
    ];
    
    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    
    public function product()
    {
        return $this->belongsTo(Product::class);
    }
    
    // Scopes
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
    
    public function scopeOverdue($query)
    {
        return $query->where('status', 'overdue');
    }
    
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }
    
    public function scopeUpcoming($query)
    {
        return $query->where('start_date', '>', now())
                    ->whereIn('status', ['confirmed', 'pending']);
    }
    
    // Accessors & Mutators
    public function getIsOverdueAttribute()
    {
        return $this->status === 'active' && $this->end_date < now()->toDateString();
    }
    
    public function getDaysRemainingAttribute()
    {
        if ($this->status !== 'active') {
            return null;
        }
        
        return Carbon::parse($this->end_date)->diffInDays(now(), false);
    }
    
    public function getTotalDaysAttribute()
    {
        return Carbon::parse($this->start_date)->diffInDays($this->end_date) + 1;
    }
    
    // Helper methods
    public function generateRentalCode()
    {
        return 'ME-' . strtoupper(uniqid());
    }
    
    public function markAsConfirmed()
    {
        $this->update([
            'status' => 'confirmed',
            'confirmed_at' => now(),
        ]);
    }
    
    public function markAsActive()
    {
        $this->update([
            'status' => 'active',
            'delivered_at' => now(),
        ]);
    }
    
    public function markAsReturned()
    {
        $this->update([
            'status' => 'returned',
            'returned_at' => now(),
        ]);
    }
    
    public function markAsCompleted()
    {
        $this->update([
            'status' => 'completed',
        ]);
    }
    
    public function checkAndMarkOverdue()
    {
        if ($this->is_overdue) {
            $this->update(['status' => 'overdue']);
        }
    }
    
    // Status badge colors for UI
    public function getStatusColorAttribute()
    {
        return match($this->status) {
            'pending' => 'yellow',
            'confirmed' => 'blue',
            'active' => 'green',
            'returned' => 'indigo',
            'overdue' => 'red',
            'cancelled' => 'gray',
            'completed' => 'emerald',
            default => 'gray'
        };
    }
    
    public function getStatusLabelAttribute()
    {
        return match($this->status) {
            'pending' => 'Pending Confirmation',
            'confirmed' => 'Confirmed',
            'active' => 'Currently Rented',
            'returned' => 'Returned',
            'overdue' => 'Overdue',
            'cancelled' => 'Cancelled',
            'completed' => 'Completed',
            default => 'Unknown'
        };
    }
}
