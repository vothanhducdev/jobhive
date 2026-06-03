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
        Schema::table('occupations', function (Blueprint $table) {
            $table->renameColumn('job_type', 'occupation_type');
            $table->renameColumn('job_option', 'occupation_option');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('occupations', function (Blueprint $table) {
            $table->renameColumn('occupation_type', 'job_type');
            $table->renameColumn('occupation_option', 'job_option');
        });
    }
};
