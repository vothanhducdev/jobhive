<?php

namespace App\Http\Controllers\Admin;

use App\Models\Location;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class LocationController extends Controller
{
    public function index()
    {
        $locations = Location::all();
        return response()->json($locations);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'   => ['required', 'string', 'max:255'],
            'region' => ['required', 'in:North,Central,South']
        ]);

        $location = Location::create($data);
        return response()->json($location, 201);
    }

    public function show($id)
    {
        $location = Location::findOrFail($id);
        return response()->json($location);
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'name'   => ['sometimes', 'string', 'max:255'],
            'region' => ['sometimes', 'in:North,Central,South']
        ]);
        $location = Location::findOrFail($id);
        $location->update($data);
        return response()->json($location);
    }

    public function destroy($id)
    {
        Location::destroy($id);
        return response()->json(null, 204);
    }
}
