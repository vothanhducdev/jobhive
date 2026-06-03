<?php

namespace App\Http\Controllers\Admin;

use App\Models\Occupation;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class OccupationController extends Controller
{
    public function index()
    {
        $occupations = Occupation::with(['company','category','location'])->get();
        return response()->json($occupations);
    }

    public function store(Request $request)
    {
       $data = $request->validate([
            'company_id'       => ['required', 'exists:companies,id'],
            'category_id'      => ['required', 'exists:categories,id'],
            'location_id'      => ['required', 'exists:locations,id'],
            'title'            => ['required', 'string', 'max:255'],
            'description'      => ['nullable', 'string'],
            'skills'           => ['nullable', 'string'],
            'salary'           => ['nullable', 'string', 'max:100'],
            'perks'            => ['nullable', 'string'],
            'experience_level' => ['required', 'in:Entry,Mid,Senior'],
            'occupation_type'         => ['required', 'in:Full-time,Part-time,Internship,Contract'],
            'occupation_option'       => ['required', 'in:Onsite,Remote,Hybrid'],
            'deadline'         => ['required', 'date']
        ]);

        $occupation = Occupation::create($data);
        return response()->json($occupation, 201);
    }

    public function show($id)
    {
       $occupation = Occupation::with(['company', 'category', 'location'])->findOrFail($id);
        return response()->json($occupation);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'company_id'       => ['sometimes', 'exists:companies,id'],
            'category_id'      => ['sometimes', 'exists:categories,id'],
            'location_id'      => ['sometimes', 'exists:locations,id'],
            'title'            => ['sometimes', 'string', 'max:255'],
            'description'      => ['sometimes', 'nullable', 'string'],
            'skills'           => ['sometimes', 'nullable', 'string'],
            'salary'           => ['sometimes', 'nullable', 'string', 'max:100'],
            'perks'            => ['sometimes', 'nullable', 'string'],
            'experience_level' => ['sometimes', 'in:Entry,Mid,Senior'],
            'job_type'         => ['sometimes', 'in:Full-time,Part-time,Internship,Contract'],
            'job_option'       => ['sometimes', 'in:Onsite,Remote,Hybrid'],
            'deadline'         => ['sometimes', 'date']
        ]);
        $occupation = Occupation::findOrFail($id);
        $occupation->update($data);
        return response()->json($occupation);
    }

    public function destroy($id)
    {
        Occupation::destroy($id);
        return response()->json(null, 204);
    }
}
