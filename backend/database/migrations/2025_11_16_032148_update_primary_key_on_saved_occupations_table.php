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
        DB::statement(
            'ALTER TABLE saved_occupations 
             DROP PRIMARY KEY, 
             ADD PRIMARY KEY (id)'
        );
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::statement(
            'ALTER TABLE saved_occupations 
             DROP PRIMARY KEY, 
             ADD PRIMARY KEY (id, user_id, occupation_id)'
        );
    }
};