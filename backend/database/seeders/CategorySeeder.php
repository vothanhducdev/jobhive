<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            ['IT & Software', 'Jobs related to information technology, software development, and engineering.', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            ['Marketing', 'Positions focused on marketing, branding, and digital campaigns.', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            ['Finance', 'Financial roles including accounting, analysis, and investment.', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            ['Healthcare', 'Jobs in medical services, health management, and clinical support.', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            ['Government & Public Sector', 'Careers in government agencies and public service sectors.', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
        ];

        foreach ($data as $record) {
            DB::table('categories')->insert(
                [
                    'name' => $record[0],
                    'description' => $record[1],
                    'created_at' => $record[2],
                    'updated_at' => $record[3],
                ]
            );
        }
    }
}
