<?php

namespace App\Http\Controllers;

use App\Models\Occupation;
use Illuminate\Http\Request;

class OccupationController extends Controller
{
    public function index(Request $request)
    {
        $query = Occupation::with(['company', 'location']);

        // Search by keyword (job title or company name), case-insensitive
        if ($request->filled('keyword')) {
            $keyword = strtolower($request->input('keyword'));
            $query->where(function ($q) use ($keyword) {
                $q->whereRaw('LOWER(title) LIKE ?', ['%' . $keyword . '%'])
                ->orWhereHas('company', function ($q_company) use ($keyword) {
                    $q_company->whereRaw('LOWER(name) LIKE ?', ['%' . $keyword . '%']);
                });
            });
        }

        // Filter by location, only if provided
        if ($request->filled('location')) {
            $locationName = $request->input('location');
            $query->whereHas('location', function ($q) use ($locationName) {
                $q->where('name', 'like', '%' . $locationName . '%');
            });
        }

        // Filter by company (if a specific company filter is passed, separate from keyword)
        if ($request->filled('company')) {
            $companyName = $request->input('company');
            $query->whereHas('company', function ($q) use ($companyName) {
                $q->where('name', $companyName);
            });
        }
        
        // Filter by category
        if ($request->filled('category') && $request->input('category') !== 'Ngẫu nhiên') {
            $categoryName = $request->input('category');
            $query->whereHas('category', function ($q) use ($categoryName) {
                $q->where('name', $categoryName);
            });
        }

        // Filter by salary
        if ($request->filled('salary')) {
            $salaryFilter = $request->input('salary');

            if ($salaryFilter === 'Negotiable') {
                $query->where('salary', 'like', '%Thỏa thuận%');
            } else if ($salaryFilter === 'Up to $1000') {
                // salary_start <= 1000
                $query->whereRaw("CAST(REPLACE(REPLACE(SUBSTRING_INDEX(salary, '-', 1), '$', ''), ',', '') AS UNSIGNED) <= 1000");
            } else if ($salaryFilter === '$1000 - $1500') {
                // salary_start <= 1500 AND salary_end >= 1000
                $query->whereRaw("CAST(REPLACE(REPLACE(SUBSTRING_INDEX(salary, '-', 1), '$', ''), ',', '') AS UNSIGNED) <= 1500")
                      ->whereRaw("CAST(REPLACE(REPLACE(SUBSTRING_INDEX(salary, '-', -1), '$', ''), ',', '') AS UNSIGNED) >= 1000");
            } else if ($salaryFilter === '$1500 - $2000') {
                // salary_start <= 2000 AND salary_end >= 1500
                $query->whereRaw("CAST(REPLACE(REPLACE(SUBSTRING_INDEX(salary, '-', 1), '$', ''), ',', '') AS UNSIGNED) <= 2000")
                      ->whereRaw("CAST(REPLACE(REPLACE(SUBSTRING_INDEX(salary, '-', -1), '$', ''), ',', '') AS UNSIGNED) >= 1500");
            } else if ($salaryFilter === 'Over $2000') {
                // salary_end > 2000
                $query->whereRaw("CAST(REPLACE(REPLACE(SUBSTRING_INDEX(salary, '-', -1), '$', ''), ',', '') AS UNSIGNED) > 2000");
            }
        }

        // Filter by level
        if ($request->filled('level')) {
            $query->where('level', $request->input('level'));
        }
        
        $occupations = $query->latest()->paginate(9);

        return response()->json($occupations);
    }

    public function show($id)
    {
        $occupation = Occupation::with(['company', 'location', 'category'])->findOrFail($id);
        return response()->json($occupation);
    }
}
