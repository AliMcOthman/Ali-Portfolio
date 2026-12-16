<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use Illuminate\Http\Request;

class ExperienceController extends Controller
{
    // Public: Get all experiences
    public function index()
    {
        $experiences = Experience::orderByDesc('start_date')->get();

        return response()->json($experiences);
    }

    // Admin: Get all experiences
    public function adminIndex()
    {
        $experiences = Experience::orderByDesc('start_date')->get();

        return response()->json($experiences);
    }

    // Admin: Create experience
    public function store(Request $request)
    {
        $validated = $request->validate([
            'company' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'is_current' => 'boolean',
        ]);

        if ($validated['is_current'] ?? false) {
            $validated['end_date'] = null;
        }

        $experience = Experience::create($validated);

        return response()->json($experience, 201);
    }

    // Admin: Update experience
    public function update(Request $request, Experience $experience)
    {
        $validated = $request->validate([
            'company' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'location' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'is_current' => 'boolean',
        ]);

        if ($validated['is_current'] ?? false) {
            $validated['end_date'] = null;
        }

        $experience->update($validated);

        return response()->json($experience);
    }

    // Admin: Delete experience
    public function destroy(Experience $experience)
    {
        $experience->delete();

        return response()->json([
            'message' => 'Experience deleted successfully.',
        ]);
    }
}
