<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Education;

class EducationController extends Controller
{
    public function index()
    {
        $education = Education::orderByDesc('start_date')->get();

        return response()->json($education);
    }
}
