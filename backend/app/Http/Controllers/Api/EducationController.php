<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Education;
use Illuminate\Http\Request;

class EducationController extends Controller
{
    // Public: Get all education records
    public function index()
    {
        $education = Education::orderByDesc('start_date')->get();

        return response()->json($education);
    }

    // Admin: Get all education records
    public function adminIndex()
    {
        $education = Education::orderByDesc('start_date')->get();

        return response()->json($education);
    }

    // Admin: Add new education
    public function store(Request $request)
    {
        $validated = $request->validate([
            'institution' => 'required|string|max:255',
            'degree' => 'required|string|max:255',
            'field_of_study' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $education = Education::create($validated);

        return response()->json($education, 201);
    }

    // Admin: Update education
    public function update(Request $request, Education $education)
    {
        $validated = $request->validate([
            'institution' => 'required|string|max:255',
            'degree' => 'required|string|max:255',
            'field_of_study' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $education->update($validated);

        return response()->json($education);
    }

    // Admin: Delete education
    public function destroy(Education $education)
    {
        $education->delete();

        return response()->json([
            'message' => 'Education deleted successfully.',
        ]);
    }
}
