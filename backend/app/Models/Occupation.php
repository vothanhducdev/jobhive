<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Company;
use App\Models\Category;
use App\Models\Location;
use App\Models\SavedOccupation;
use App\Models\Application; 

class Occupation extends Model
{
    /** @use HasFactory<\Database\Factories\JobFactory> */
    use HasFactory;

    protected $fillable = [
        'company_id',
        'category_id',
        'location_id',
        'title',
        'description',
        'skills',
        'salary',
        'perks',
        'experience_level',
        'occupation_type', 
        'occupation_option', 
        'deadline'
    ];

     protected $appends = ['job_type', 'job_option'];

    public function getJobTypeAttribute()
    {    
        return $this->occupation_type;
    }
    public function getJobOptionAttribute()
    {    
        return $this->occupation_option;
    }

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function location()
    {
        return $this->belongsTo(Location::class);
    }

    public function savedOccupations()
    {
        return $this->hasMany(SavedOccupation::class);
    }

    public function applications()
    {
        return $this->hasMany(Application::class);
    }
}
