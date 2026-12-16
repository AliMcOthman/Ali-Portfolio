<?php

use App\Http\Controllers\Api\EducationController;
use App\Http\Controllers\Api\ExperienceController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\PersonalInfoController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\SkillController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Authenticated user
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Public routes
Route::get('/personal-info', [PersonalInfoController::class, 'index']);
Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/skills', [SkillController::class, 'index']);
Route::get('/experiences', [ExperienceController::class, 'index']);
Route::get('/education', [EducationController::class, 'index']);

Route::post('/messages', [MessageController::class, 'store']);

// Login
Route::post('/login', [AuthController::class, 'login']);

// Admin protected routes
Route::middleware(['auth:sanctum', 'admin'])->group(function () {

    Route::get('/admin/dashboard', [DashboardController::class, 'index']);

    Route::post('/logout', [AuthController::class, 'logout']);


    // Admin Projects
    Route::post('/projects/{project}/image', [ProjectController::class, 'uploadImage']);

    Route::get('/admin/projects', [ProjectController::class, 'adminIndex']);

    Route::delete('/admin/projects/{project}', [ProjectController::class, 'destroy']);

    Route::post('/admin/projects', [ProjectController::class, 'store']);

    Route::put('/admin/projects/{project}', [ProjectController::class, 'update']);


    // Admin Skills
    Route::get('/admin/skills', [SkillController::class, 'adminIndex']);

    Route::post('/admin/skills', [SkillController::class, 'store']);

    Route::put('/admin/skills/{skill}', [SkillController::class, 'update']);

    Route::delete('/admin/skills/{skill}', [SkillController::class, 'destroy']);


    // Admin Education
    Route::get('/admin/education', [EducationController::class, 'adminIndex']);

    Route::post('/admin/education', [EducationController::class, 'store']);

    Route::put('/admin/education/{education}', [EducationController::class, 'update']);

    Route::delete('/admin/education/{education}', [EducationController::class, 'destroy']);


    // Admin Experiences
    Route::get('/admin/experiences', [ExperienceController::class, 'adminIndex']);

    Route::post('/admin/experiences', [ExperienceController::class, 'store']);

    Route::put('/admin/experiences/{experience}', [ExperienceController::class, 'update']);

    Route::delete('/admin/experiences/{experience}', [ExperienceController::class, 'destroy']);

    // Admin Personal Info

    Route::get('/admin/personal-info', [PersonalInfoController::class, 'adminIndex']);

    Route::put('/admin/personal-info', [PersonalInfoController::class, 'update']);

    Route::post('/admin/personal-info/profile-image', [PersonalInfoController::class, 'uploadProfileImage']);

    Route::post('/admin/personal-info/cv', [PersonalInfoController::class, 'uploadCv']);

    // Admin Messages
    Route::get('/admin/messages', [MessageController::class, 'adminIndex']);

    Route::put('/admin/messages/{message}/read', [MessageController::class, 'markAsRead']);

    Route::delete('/admin/messages/{message}', [MessageController::class, 'destroy']);

});
