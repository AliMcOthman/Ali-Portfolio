<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Project extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'short_description',
        'description',
        'image',
        'github_url',
        'live_url',
        'technologies',
        'project_date',
        'is_featured',
    ];

    protected function casts(): array
    {
        return [
            'project_date' => 'date',
            'is_featured' => 'boolean',
        ];

    }

    public function images(): HasMany
    {
        return $this->hasMany(ProjectImage::class);
    }
}
