<?php

namespace App\Http\Controllers;

use App\Models\Location;
use Illuminate\Http\Request;

class LocationController extends Controller
{
    public function index()
    {
        $locations = Location::all()->toArray();
        return response()->json(['data' => $locations]);
    }

    public function show($id)
    {
        $location = Location::findOrFail($id);
        return response()->json($location);
    }
}
