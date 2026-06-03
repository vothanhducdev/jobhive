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
        Schema::table('feedbacks', function (Blueprint $table) {
            $table->text('comment')->nullable()->change();
        });

        Schema::table('applications', function (Blueprint $table) {
            $table->text('resume_file_path')->nullable()->change();
            $table->text('cover_letter')->nullable()->change();
        });

        Schema::table('companies', function (Blueprint $table) {
            $table->text('description')->nullable()->change();
            $table->string('logo_url', 1000)->nullable()->change();
            $table->string('website', 255)->nullable()->change();
            $table->string('address', 1000)->nullable()->change();
        });

        Schema::table('occupations', function (Blueprint $table) {
            $table->longText('description')->nullable()->change();
            $table->longText('skills')->nullable()->change();
            $table->string('salary', 255)->nullable()->change();
            $table->text('perks')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('feedbacks', function (Blueprint $table) {
            $table->text('comment')->nullable(false)->change();

        });

        Schema::table('applications', function (Blueprint $table) {
            $table->text('resume_file_path')->nullable(false)->change();
            $table->text('cover_letter')->nullable(false)->change();
        });

        Schema::table('companies', function (Blueprint $table) {
            $table->text('description')->nullable(false)->change();
            $table->string('logo_url', 255)->nullable(false)->change();
            $table->string('website', 255)->nullable(false)->change();
            $table->string('address', 255)->nullable(false)->change();
        });

        Schema::table('occupations', function (Blueprint $table) {
            $table->longText('description')->nullable(false)->change();
            $table->longText('skills')->nullable(false)->change();
            $table->string('salary', 255)->nullable(false)->change();
            $table->text('perks')->nullable(false)->change();
        });
    }
};
