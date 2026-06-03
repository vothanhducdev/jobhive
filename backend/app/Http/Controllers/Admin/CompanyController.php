<?php

namespace App\Http\Controllers\Admin;

use App\Models\Company;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class CompanyController extends Controller
{
    public function index()
    {
        $companies = Company::all();
        return response()->json($companies);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'        => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'logo_url'    => ['nullable', 'string', 'max:1000'],
            'website'     => ['nullable', 'string', 'max:255'],
            'address'     => ['nullable', 'string', 'max:255']
        ]);

        $company = Company::create($data);
        return response()->json($company, 201);
    }

    public function show($id)
    {
        $company = Company::findOrFail($id);
        return response()->json($company);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'name'        => ['sometimes', 'string', 'max:255'],
            'description' => ['sometimes', 'nullable', 'string'],
            'logo_url'    => ['sometimes', 'nullable', 'string', 'max:255'],
            'website'     => ['sometimes', 'nullable', 'string', 'max:255'],
            'address'     => ['sometimes', 'nullable', 'string', 'max:255']
        ]);
        $company = Company::findOrFail($id);
        $company->update($data);
        return response()->json($company);
    }

    public function destroy($id)
    {
        Company::destroy($id);
        return response()->json(null, 204);
    }
}
