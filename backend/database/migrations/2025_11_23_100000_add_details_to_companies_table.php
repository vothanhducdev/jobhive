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
        Schema::table('companies', function (Blueprint $table) {
            $table->string('industry')->nullable()->after('description');
            $table->string('cover')->nullable()->after('industry');
            $table->boolean('is_pro')->default(false)->after('cover');
            $table->string('logo_color')->nullable()->after('is_pro');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            $table->dropColumn(['industry', 'cover', 'is_pro', 'logo_color']);
        });
    }
};
