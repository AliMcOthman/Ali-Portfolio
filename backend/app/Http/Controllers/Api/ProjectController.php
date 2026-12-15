<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Validation\Rule;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::with('images')
            ->orderByDesc('project_date')
            ->get()
            ->map(function ($project) {
                $project->image_url = $project->image
                    ? asset('storage/' . $project->image)
                    : null;

                $project->images->each(function ($image) {
                    $image->image_url = asset('storage/' . $image->image_path);
                });

                return $project;
            });

        return response()->json($projects);
    }

    public function uploadImage(Request $request, Project $project)
    {
        $validated = $request->validate([
            'image' => ['required', 'image', 'mimes:jpeg,png,jpg,webp', 'max:5120'],
        ]);

        $path = $validated['image']->store('projects', 'public');

        if ($project->image) {
            Storage::disk('public')->delete($project->image);
        }

        $project->update([
            'image' => $path,
        ]);

        return response()->json([
            'message' => 'Image uploaded successfully.',
            'image_url' => asset('storage/' . $path),
        ]);
    }


    public function adminIndex()
    {
        $projects = Project::with('images')
            ->orderByDesc('project_date')
            ->get()
            ->map(function ($project) {
                $project->image_url = $project->image
                    ? asset('storage/' . $project->image)
                    : null;

                $project->images->each(function ($image) {
                    $image->image_url = asset('storage/' . $image->image_path);
                });

                return $project;
            });

        return response()->json($projects);
    }


    public function destroy(Request $request, Project $project)
    {
        // Delete main image
        if ($project->image) {
            Storage::disk('public')->delete($project->image);
        }

        // Delete additional image files
        foreach ($project->images as $image) {
            Storage::disk('public')->delete($image->image_path);
        }

        // Delete project and related image records automatically
        $project->delete();

        return response()->json([
            'message' => 'Project deleted successfully.',
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:projects,slug',
            'short_description' => 'required|string',
            'description' => 'nullable|string',
            'github_url' => 'nullable|url',
            'live_url' => 'nullable|url',
            'technologies' => 'nullable|string',
            'project_date' => 'nullable|date',
            'is_featured' => 'boolean',
        ]);

        $project = Project::create($validated);

        return response()->json([
            'message' => 'Project created successfully.',
            'project' => $project,
        ],201);

    }


    public function update(Request $request, Project $project)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',

            'slug' => [
                'required',
                'string',
                'max:255',
                Rule::unique('projects', 'slug')->ignore($project->id),
            ],

            'short_description' => 'required|string',
            'description' => 'nullable|string',
            'github_url' => 'nullable|url',
            'live_url' => 'nullable|url',
            'technologies' => 'nullable|string',
            'project_date' => 'nullable|date',
            'is_featured' => 'required|boolean',
        ]);

        $project->update($validated);

        return response()->json([
            'message' => 'Project updated successfully.',
            'project' => $project->fresh(),
        ]);
    }



}
