<?php

namespace Database\Seeders;

use App\Models\PersonalInfo;
use Illuminate\Database\Seeder;

class PersonalInfoSeeder extends Seeder
{
    public function run(): void
    {
        PersonalInfo::updateOrCreate(
            ['id' => 1],
            [
                'name' => 'Ali Al-Ali',
                'job_title' => 'Full-Stack Web Developer',
                'about' => 'I build modern web applications using Laravel, React and modern web technologies.',
                'email' => 'a.alali.web@gmail.com',
                'phone' => '071661114629',
                'location' => 'Eningen unter Achalm, Germany',
                'profile_image' => null,
                'linkedin_url' => 'https://linkedin.com/in/ali-al-ali-181b75277',
                'github_url' => 'https://github.com/AliMcOthman',
                'cv_url' => null,
            ]
        );
    }
}
