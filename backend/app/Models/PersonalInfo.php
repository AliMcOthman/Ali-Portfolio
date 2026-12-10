<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PersonalInfo extends Model
{
    protected $fillable = [
        'name',
        'job_title',
        'about',
        'email',
        'phone',
        'location',
        'profile_image',
        'linkedin_url',
        'github_url',
        'cv_url',
    ];
}
