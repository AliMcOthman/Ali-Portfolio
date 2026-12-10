<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'title' => 'EasyOrder',
                'slug' => 'easyorder',
                'short_description' => 'An online ordering application.',
                'description' => 'A web application for managing and processing orders.',
                'technologies' => 'PHP, MySQL, HTML, CSS, JavaScript',
                'github_url' => 'https://github.com/AliMcOthman/EasyOrder',
                'is_featured' => true,
            ],
            [
                'title' => 'Praxisverwaltungssystem',
                'slug' => 'praxisverwaltungssystem',
                'short_description' => 'A medical practice management application.',
                'description' => 'A desktop application for managing medical practice operations.',
                'technologies' => 'Java, JavaFX',
                'github_url' => 'https://github.com/AliMcOthman/Praxisverwaltungssystem',
                'is_featured' => true,
            ],
            [
                'title' => 'Chat App',
                'slug' => 'chat-app',
                'short_description' => 'A real-time messaging application.',
                'description' => 'A real-time chat application with messaging functionality.',
                'technologies' => 'Node.js, Express, Socket.IO, SQLite',
                'github_url' => 'https://github.com/AliMcOthman/chat-app',
                'is_featured' => true,
            ],
            [
                'title' => 'Alfa-Shop',
                'slug' => 'alfa-shop',
                'short_description' => 'A full-stack online shopping application.',
                'description' => 'An e-commerce application built with modern web technologies.',
                'technologies' => 'TypeScript, React, Node.js, Prisma',
                'github_url' => 'https://github.com/AliMcOthman/Alfa-Shop',
                'is_featured' => true,
            ],
            [
                'title' => 'Alfa-Show',
                'slug' => 'alfa-show',
                'short_description' => 'A movie and TV series platform.',
                'description' => 'A platform for discovering movies and TV series.',
                'technologies' => 'Next.js, TypeScript, Prisma, SQLite',
                'github_url' => 'https://github.com/AliMcOthman/Alfa-Show',
                'is_featured' => true,
            ],
        ];

        foreach ($projects as $project) {
            Project::updateOrCreate(
                ['slug' => $project['slug']],
                $project
            );
        }
    }
}
