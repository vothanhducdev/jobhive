<?php

namespace App\Http\Controllers;

use App\Models\SavedOccupation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class SavedOccupationController extends Controller
{
    public function index()
    {
        $savedOccupations = SavedOccupation::with('occupation.company', 'occupation.location')->where('user_id', auth()->id())->get();
        return response()->json($savedOccupations);
    }

    public function store(Request $request)
    {
        Log::info('Store method called.');
        $validatedData = $request->validate([
            'occupation_id' => 'required|exists:occupations,id',
        ]);
        Log::info('Validation passed.', $validatedData);

        $userId = auth()->id();
        Log::info('User ID:', ['user_id' => $userId]);

        $savedOccupation = SavedOccupation::create([
            'user_id' => $userId,
            'occupation_id' => $request->occupation_id,
        ]);
        Log::info('Saved occupation created:', ['saved_occupation' => $savedOccupation]);

        return response()->json($savedOccupation, 201);
    }

    public function show($id)
    {
        $savedOccupation = SavedOccupation::findOrFail($id);
        return response()->json($savedOccupation);
    }

    public function destroy($id)
    {
        Log::info('Destroy method called.');
        $userId = auth()->id();
        Log::info('User ID and Occupation ID:', ['user_id' => $userId, 'occupation_id' => $id]);
        $savedOccupation = SavedOccupation::where('occupation_id', $id)->where('user_id', $userId)->first();

        if ($savedOccupation) {
            Log::info('Saved occupation found. Deleting...');
            $savedOccupation->delete();
            Log::info('Saved occupation deleted.');
            return response()->json(null, 204);
        }

        Log::info('Saved occupation not found.');
        return response()->json(['message' => 'Saved occupation not found.'], 404);
    }
}
