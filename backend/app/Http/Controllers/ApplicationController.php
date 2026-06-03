<?php

namespace App\Http\Controllers;

use App\Models\Application;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function index()
    {
        $applications = Application::with('occupation.company', 'occupation.location');  
        return response()->json($applications);
    }

    public function show($id)
    {
        $application = Application::findOrFail($id);
        return response()->json($application);
    }

  public function showByUser($user_id)
    {
      $applications = Application::with('occupation.company', 'occupation.location','user')
        ->where('user_id', $user_id)
        ->orderBy('created_at', 'desc')
        ->get();

     return response()->json($applications);
    }

public function store(Request $request)
{    
    $validated = $request->validate([
        'user_id'          => 'required|exists:users,id',
        'occupation_id'    => 'required|exists:occupations,id',
        'name'             => 'required|string|max:255',
        'email'            => 'required|email|max:255',
        'resume'           => 'required|file|mimes:pdf,doc,docx|max:2048',
        'cover_letter'     => 'string'
    ]);

    // 2. Upload resume (file CV)
    $resumePath = $request->file('resume')->store('resumes', 'public');
    
    $application = Application::create([
        'user_id'          => $validated['user_id'],
        'occupation_id'    => $validated['occupation_id'],
        'name'             => $validated['name'],
        'email'            => $validated['email'],
        'resume_file_path' => $resumePath,
        'cover_letter'     => $validated['cover_letter'],
    ]);
    return response()->json($application, 201);
}}


