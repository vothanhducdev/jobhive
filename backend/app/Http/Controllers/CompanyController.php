<?php

namespace App\Http\Controllers;

use App\Models\Company;
use Illuminate\Http\Request;

class CompanyController extends Controller
{
    public function index()
    {
        $companies = Company::with('occupations.category')->withCount('occupations')->get();
        return response()->json($companies);
    }

    public function show($id)
    {
        $company = Company::withCount('occupations')->findOrFail($id);
        return response()->json($company);
    }
}
