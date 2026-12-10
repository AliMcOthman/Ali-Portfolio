<?php

namespace Database\Seeders;

use App\Models\Experience;
use Illuminate\Database\Seeder;

class ExperienceSeeder extends Seeder
{
    public function run(): void
    {

        $experiences = [
            [
                'company' => 'M&M',
                'position' => 'Frontend Developer',
                'location' => 'Riyadh, Saudi Arabia',
                'description' => 'Worked on frontend web application development.',
                'start_date' => '2015-01-01',
                'end_date' => '2019-12-31',
                'is_current' => false,
            ],
        ];


        foreach ($experiences as $experience) {
            Experience::updateOrCreate(
                [
                    'company' => $experience['company'],
                    'position' => $experience['position'],
                ],
                $experience
            );
        }
    }
}
