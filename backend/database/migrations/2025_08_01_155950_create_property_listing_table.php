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
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('propertyType');
            $table->string('address');
            $table->string('city');
            $table->string('state')->nullable();
            $table->string('country')->default('Nepal');
            $table->string('zip_code')->nullable();
            $table->decimal('price', 12, 2);
            $table->enum('type', ['rent', 'sale'])->default('rent');
            $table->integer('bedrooms')->default(1);
            $table->integer('bathrooms')->default(1);
            $table->integer('area_sqft')->nullable();
            $table->boolean('is_available')->default(true);
            $table->string('image_path')->nullable(); // optional for photo
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); // owner
            $table->timestamps();
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('property_listing');
    }
};
