<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Occupation;
use App\Models\User;

class Application extends Model
{
    /** @use HasFactory<\Database\Factories\licationFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'occupation_id',
        'name',
        'email',
        'resume_file_path',
        'cover_letter'
    ];

    protected $with = [
        'occupation',
        'user'
    ];

    public function occupation()
    {
        return $this->belongsTo(Occupation::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
