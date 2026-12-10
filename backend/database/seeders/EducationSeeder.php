<?php

namespace Database\Seeders;

use App\Models\Education;
use Illuminate\Database\Seeder;

class EducationSeeder extends Seeder
{
    public function run(): void
    {
        Education::updateOrCreate(
            [
                'institution' => 'MUST',
                'degree' => 'Bachelor',
            ],
            [
                'institution' => 'Mamoun University for Science and Technology',
                'degree' => 'Bachelor',
                'field_of_study' => 'Computer Systems Engineering',
                'location' => 'Syria',
                'description' => 'Bachelor of Computer Systems Engineering.',
                'start_date' => null,
                'end_date' => '2011-01-01',
            ]
        );
    }
}
