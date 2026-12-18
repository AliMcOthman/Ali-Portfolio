<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::with('images')
            ->orderByDesc('project_date')
            ->get();

        $projects->each(function ($project) {
            $project->image_url = $project->image
                ? Storage::disk('public')->url($project->image)
                : null;

            $project->images->each(function ($image) {
                $image->image_url = Storage::disk('public')->url(
                    $image->image_path
                );
            });
        });

        return response()->json($projects);
    }

    public function adminIndex()
    {
        $projects = Project::with('images')
            ->orderByDesc('project_date')
            ->get();

        $projects->each(function ($project) {
            $project->image_url = $project->image
                ? Storage::disk('public')->url($project->image)
                : null;

            $project->images->each(function ($image) {
                $image->image_url = Storage::disk('public')->url(
                    $image->image_path
                );
            });
        });

        return response()->json($projects);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:projects,slug',
            'short_description' => 'required|string',
            'description' => 'nullable|string',
            'github_url' => 'nullable|url|max:255',
            'live_url' => 'nullable|url|max:255',
            'technologies' => 'nullable|string',
            'project_date' => 'nullable|date',
            'is_featured' => 'sometimes|boolean',
        ]);

        $project = Project::create($validated);

        return response()->json([
            'message' => 'Project created successfully.',
            'project' => $project,
        ], 201);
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
            'github_url' => 'nullable|url|max:255',
            'live_url' => 'nullable|url|max:255',
            'technologies' => 'nullable|string',
            'project_date' => 'nullable|date',
            'is_featured' => 'sometimes|boolean',
        ]);

        $project->update($validated);

        return response()->json([
            'message' => 'Project updated successfully.',
            'project' => $project,
        ]);
    }

    public function uploadImage(Request $request, Project $project)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        if ($project->image) {
            Storage::disk('public')->delete($project->image);
        }

        $path = $request->file('image')->store('projects', 'public');

        $project->update([
            'image' => $path,
        ]);

        return response()->json([
            'message' => 'Project image uploaded successfully.',
            'image' => $path,
            'image_url' => Storage::disk('public')->url($path),
        ]);
    }

    public function destroy(Project $project)
    {
        if ($project->image) {
            Storage::disk('public')->delete($project->image);
        }

        foreach ($project->images as $image) {
            Storage::disk('public')->delete($image->image_path);
        }

        $project->delete();

        return response()->json([
            'message' => 'Project deleted successfully.',
        ]);
    }
}
