<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
   public function register (Request $request) {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:6'
        ]);      
             
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),            
        ]);       
        return response()->json(['message' => 'User registered successfully', 'user' => $user], 201);    

    }

    public function login (Request $request) {
        $request->validate([
            'email' => 'required|string|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        if(!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;
        return response()->json(['message' => 'User logged in successfully', 'token' => $token, 'user' => $user], 200);

    }

    public function logout (Request $request) {
        $request->user()->tokens()->delete();
        return response()->json(['message' => 'User logged out successfully'], 200);
    }

     public function profile(Request $request)
    {
        return response()->json([
            'user' => $request->user()
        ], 200);
    }      
}
