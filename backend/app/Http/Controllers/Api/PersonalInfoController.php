<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PersonalInfo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PersonalInfoController extends Controller
{
    // Public: Get personal information
    public function index()
    {
        $personalInfo = PersonalInfo::first();

        return response()->json($personalInfo);
    }

    // Admin: Get personal information
    public function adminIndex()
    {
        $personalInfo = PersonalInfo::first();

        return response()->json($personalInfo);
    }

    // Admin: Update personal information
    public function update(Request $request)
    {
        $personalInfo = PersonalInfo::firstOrFail();

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'job_title' => 'required|string|max:255',
            'about' => 'nullable|string',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'location' => 'nullable|string|max:255',
            'linkedin_url' => 'nullable|url|max:255',
            'github_url' => 'nullable|url|max:255',
        ]);

        $personalInfo->update($validated);

        return response()->json($personalInfo);
    }

    // Admin: Upload profile image
    public function uploadProfileImage(Request $request)
    {
        $request->validate([
            'profile_image' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $personalInfo = PersonalInfo::firstOrFail();

        if (
            $personalInfo->profile_image &&
            Storage::disk('public')->exists($personalInfo->profile_image)
        ) {
            Storage::disk('public')->delete($personalInfo->profile_image);
        }

        $path = $request->file('profile_image')
            ->store('personal-info', 'public');

        $personalInfo->update([
            'profile_image' => $path,
        ]);

        return response()->json([
            'message' => 'Profile image uploaded successfully.',
            'profile_image' => $path,
            'profile_image_url' => Storage::disk('public')->url($path),
        ]);
    }

    // Admin: Upload CV
    public function uploadCv(Request $request)
    {
        $request->validate([
            'cv' => 'required|file|mimes:pdf|max:5120',
        ]);

        $personalInfo = PersonalInfo::firstOrFail();

        if (
            $personalInfo->cv_url &&
            Storage::disk('public')->exists($personalInfo->cv_url)
        ) {
            Storage::disk('public')->delete($personalInfo->cv_url);
        }

        $path = $request->file('cv')
            ->store('personal-info', 'public');

        $personalInfo->update([
            'cv_url' => $path,
        ]);

        return response()->json([
            'message' => 'CV uploaded successfully.',
            'cv_url' => $path,
            'cv_download_url' => Storage::disk('public')->url($path),
        ]);
    }
}
