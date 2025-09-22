<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rentals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('product_id')->constrained()->onDelete('cascade');
            $table->string('rental_code')->unique(); // Unique rental reference code
            
            // Rental dates
            $table->date('start_date');
            $table->date('end_date');
            $table->integer('rental_days');
            
            // Pricing
            $table->decimal('daily_rate', 10, 2);
            $table->decimal('total_amount', 10, 2);
            $table->decimal('security_deposit', 10, 2)->default(0);
            $table->decimal('deposit_paid', 10, 2)->default(0);
            
            // Status management
            $table->enum('status', [
                'pending',      // Initial booking
                'confirmed',    // Payment confirmed
                'active',       // Currently rented
                'returned',     // Item returned
                'overdue',      // Past return date
                'cancelled',    // Booking cancelled
                'completed'     // Fully completed transaction
            ])->default('pending');
            
            // Customer information
            $table->string('customer_name');
            $table->string('customer_email');
            $table->string('customer_phone');
            $table->text('delivery_address')->nullable();
            
            // Additional details
            $table->text('special_instructions')->nullable();
            $table->text('notes')->nullable(); // Admin notes
            $table->json('size_color_info')->nullable(); // Store selected size/color
            
            // Tracking
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamp('delivered_at')->nullable();
            $table->timestamp('returned_at')->nullable();
            
            $table->timestamps();
            
            // Indexes
            $table->index(['status', 'start_date']);
            $table->index(['user_id', 'status']);
            $table->index('rental_code');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rentals');
    }
};
