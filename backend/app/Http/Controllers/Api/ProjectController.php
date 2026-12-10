<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Faker\Provider\ar_EG\Person;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::with('images')->orderByDesc('project_date')->get();
        return response()->json($projects);
    }
}
