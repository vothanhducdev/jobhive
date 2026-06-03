<?php

namespace App\Http\Controllers;

use App\Models\Feedback;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class FeedbackController extends Controller
{
    public function index()
    {
        $feedbacks = Feedback::with('user')->latest()->get();
        return response()->json($feedbacks);
    }

    public function show($id)
    {
        $feedback = Feedback::with('user')->findOrFail($id);
        return response()->json($feedback);
    }

    public function store(Request $request)
    {
        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string',
        ]);

        $feedback = new Feedback();
        $feedback->user_id = Auth::id();
        $feedback->rating = $request->rating;
        $feedback->comment = $request->comment;
        $feedback->save();

        return response()->json($feedback, 201);
    }
}
