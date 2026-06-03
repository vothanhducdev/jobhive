<?php

namespace App\Http\Controllers\Admin;


use App\Models\Application;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function index()
    {
        $applications = Application::all();
        return response()->json($applications);
    }

    public function store(Request $request)
    {
       $data = $request->validate([
            'user_id'          => ['required', 'exists:users,id'],
            'occupation_id'    => ['required', 'exists:occupations,id'],
            'name'             => ['required', 'string', 'max:255'],
            'email'            => ['required', 'email', 'max:255'],
            'resume_file_path' => ['nullable', 'string', 'max:255'],
            'cover_letter'     => ['nullable', 'string']
        ]);
        $application = Application::create($data);
        return response()->json($application, 201);
    }

    public function show($id)
    {
        $application = Application::findOrFail($id);
        return response()->json($application);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'user_id'          => ['sometimes', 'exists:users,id'],
            'occupation_id'    => ['sometimes', 'exists:occupations,id'],
            'name'             => ['sometimes', 'string', 'max:255'],
            'email'            => ['sometimes', 'email', 'max:255'],
            'resume_file_path' => ['sometimes', 'nullable', 'string', 'max:255'],
            'cover_letter'     => ['sometimes', 'nullable', 'string']
        ]);
        $application = Application::findOrFail($id);
        $application->update($data);
        return response()->json($application);
    }

    public function destroy($id)
    {
        Application::destroy($id);
        return response()->json(null, 204);
    }
}
