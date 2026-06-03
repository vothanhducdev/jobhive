<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::withCount('occupations')->get();
        return response()->json($categories);
    }

    public function show($id)
    {
        $category = Category::withCount('occupations')->findOrFail($id);
        return response()->json($category);
    }
}
