<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('occupations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->cascadeOnDelete();
            $table->foreignId('category_id')->constrained()->cascadeOnDelete();
            $table->foreignId('location_id')->constrained()->cascadeOnDelete();
            $table->string('title', 255);
            $table->longText('description');
            $table->longText('skills');
            $table->string('salary', 255);
            $table->text('perks');
            $table->enum('experience_level', ['Entry', 'Mid', 'Senior']);
            $table->enum('job_type', ['Full-time', 'Part-time', 'Internship', 'Contract']);
            $table->enum('job_option', ['Onsite', 'Remote', 'Hybrid']);
            $table->date('deadline');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('occupations');
    }
};
