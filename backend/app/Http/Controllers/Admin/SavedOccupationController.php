<?php

namespace App\Http\Controllers\Admin;

use App\Models\SavedOccupation;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class SavedOccupationController extends Controller
{
    public function index()
    {
        $savedOccupations = SavedOccupation::all();
        return response()->json($savedOccupations);
    }

    public function store(Request $request)
    {
       $data = $request->validate([
            'user_id'       => ['required', 'exists:users,id'],
            'occupation_id' => ['required', 'exists:occupations,id']
        ]);

        $savedOccupation = SavedOccupation::create($data);
        return response()->json($savedOccupation, 201);
    }

    public function show($id)
    {
        $savedOccupation = SavedOccupation::findOrFail($id);
        return response()->json($savedOccupation);
    }

    public function update(Request $request, $id)
    {
         $data = $request->validate([
            'user_id'       => ['sometimes', 'exists:users,id'],
            'occupation_id' => ['sometimes', 'exists:occupations,id']
        ]);
        $savedOccupation = SavedOccupation::findOrFail($id);
        $savedOccupation->update($data);
        return response()->json($savedOccupation);
    }

    public function destroy($id)
    {
        SavedOccupation::destroy($id);
        return response()->json(null, 204);
    }
}
