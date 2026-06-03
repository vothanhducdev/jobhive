<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Occupation;

class Company extends Model
{
    /** @use HasFactory<\Database\Factories\CompanyFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'logo_url',
        'website',
        'address',
        'industry',
        'cover',
        'is_pro',
        'logo_color'
    ];

    public function occupations()
    {
        return $this->hasMany(Occupation::class);
    }
}
