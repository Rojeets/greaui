<?php

namespace App\Http\Controllers;

use App\Models\Property;
use Illuminate\Http\Request;

class PropertyController extends Controller
{
    // GET: /api/properties
    public function index(Request $request)
    {
        $query = Property::query();

        if($request->has('type')){
            $query->where('propertyType', $request->type);

        }

        if($request->has('location')){
            $query->where('city', $request->location);
        }

        if($request->has('priceRange')){
            $query->where('price', '<=', $request->priceRange);
        }

        if($request->has('id')){
            $query->where('id', $request->id);
        }

        return response()->json($query->get());
    }

    // POST: /api/properties
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'address' => 'required|string',
            'propertyType' => 'required|string',
            'city' => 'required|string',
            'state' => 'required|string',
            'zip_code' => 'required|string|max:10',
            'country' => 'required|string',
            'price' => 'required|numeric',
            'type' => 'required|string',
            'bedrooms' => 'required|integer|min:0',
            'bathrooms' => 'required|integer|min:0',
            'area_sqft' => 'required|numeric',
            'is_available' => 'boolean',
            'user_id' => 'required|exists:users,id',
        ]);

        $property = Property::create($validated);

        return response()->json($property, 201);
    }

    // GET: /api/properties/{id}
    public function show($id)
    {
        $property = Property::findOrFail($id);
        return response()->json($property);
    }

    // PUT/PATCH: /api/properties/{id}
    public function update(Request $request, $id)
    {
        $property = Property::findOrFail($id);

        $property->update($request->all());

        return response()->json($property);
    }

    // DELETE: /api/properties/{id}
    public function destroy($id)
    {
        $property = Property::findOrFail($id);
        $property->delete();

        return response()->json(['message' => 'Property deleted successfully']);
    }
}
