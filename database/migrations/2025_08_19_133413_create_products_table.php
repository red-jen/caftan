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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->text('detailed_description')->nullable();
            $table->decimal('sale_price', 10, 2); // renamed from price
            $table->decimal('rental_price', 10, 2)->nullable();
            $table->string('sku')->unique();
            $table->string('category'); // changed from enum to string
            $table->string('type')->nullable(); // added type column
            $table->enum('status', ['active', 'inactive', 'draft'])->default('draft');
            $table->string('colors')->nullable(); // changed from json to string
            $table->string('sizes')->nullable(); // changed from json to string
            $table->string('material')->nullable(); // changed from materials (json) to material (string)
            $table->string('pattern')->nullable(); // added pattern column
            $table->string('occasion')->nullable(); // added occasion column
            $table->json('images')->nullable();
            $table->string('main_image')->nullable();
            $table->integer('stock_quantity')->default(0);
            $table->decimal('weight', 8, 2)->nullable();
            $table->json('dimensions')->nullable();
            $table->text('care_instructions')->nullable();
            $table->json('tags')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_rental')->default(false);
            $table->integer('rental_days')->nullable();
            $table->decimal('security_deposit', 10, 2)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
