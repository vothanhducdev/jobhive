<?php

namespace App\Http\Controllers\Admin;

use App\Models\Feedback;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class FeedbackController extends Controller
{
    public function index()
    {
        $feedbacks = Feedback::all();
        return response()->json($feedbacks);
    }

    public function store(Request $request)
    {
       $data = $request->validate([
            'user_id'    => ['required', 'exists:users,id'],
            'rating'     => ['required', 'integer', 'min:1', 'max:5'],
            'comment'    => ['nullable', 'string']
        ]);

        $feedback = Feedback::create($data);
        return response()->json($feedback, 201);
    }

    public function show($id)
    {
        $feedback = Feedback::findOrFail($id);
        return response()->json($feedback);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'user_id'    => ['sometimes', 'exists:users,id'],
            'rating'     => ['sometimes', 'integer', 'min:1', 'max:5'],
            'comment'    => ['sometimes', 'nullable', 'string']
        ]);
        $feedback = Feedback::findOrFail($id);
        $feedback->update($data);
        return response()->json($feedback);
    }

    public function destroy($id)
    {
        Feedback::destroy($id);
        return response()->json(null, 204);
    }
}
