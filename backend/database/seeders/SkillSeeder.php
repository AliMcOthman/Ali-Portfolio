<?php

namespace Database\Seeders;

use App\Models\Skill;
use Illuminate\Database\Seeder;

class SkillSeeder extends Seeder
{
    public function run(): void
    {
        $skills = [
            ['name' => 'HTML', 'category' => 'Frontend', 'level' => 'Advanced', 'sort_order' => 1],
            ['name' => 'CSS', 'category' => 'Frontend', 'level' => 'Advanced', 'sort_order' => 2],
            ['name' => 'JavaScript', 'category' => 'Frontend', 'level' => 'Advanced', 'sort_order' => 3],
            ['name' => 'TypeScript', 'category' => 'Frontend', 'level' => 'Intermediate', 'sort_order' => 4],
            ['name' => 'React', 'category' => 'Frontend', 'level' => 'Intermediate', 'sort_order' => 5],
            ['name' => 'Vue.js', 'category' => 'Frontend', 'level' => 'Intermediate', 'sort_order' => 6],
            ['name' => 'PHP', 'category' => 'Backend', 'level' => 'Advanced', 'sort_order' => 7],
            ['name' => 'Laravel', 'category' => 'Backend', 'level' => 'Intermediate', 'sort_order' => 8],
            ['name' => 'Node.js', 'category' => 'Backend', 'level' => 'Intermediate', 'sort_order' => 9],
            ['name' => 'Express.js', 'category' => 'Backend', 'level' => 'Intermediate', 'sort_order' => 10],
            ['name' => 'MySQL', 'category' => 'Database', 'level' => 'Intermediate', 'sort_order' => 11],
            ['name' => 'SQLite', 'category' => 'Database', 'level' => 'Intermediate', 'sort_order' => 12],
            ['name' => 'Prisma', 'category' => 'Database', 'level' => 'Intermediate', 'sort_order' => 13],
            ['name' => 'Git', 'category' => 'Tools', 'level' => 'Intermediate', 'sort_order' => 14],
        ];

        foreach ($skills as $skill) {
            Skill::updateOrCreate(
                ['name' => $skill['name']],
                $skill
            );
        }
    }
}
