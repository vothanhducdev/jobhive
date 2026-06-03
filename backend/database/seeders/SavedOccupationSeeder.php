<?php

namespace Database\Seeders;

use DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SavedOccupationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            [1, 3, '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            [1, 5, '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            [2, 1, '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
        ];

        foreach ($data as $record) {
            DB::table('saved_occupations')->insert([
                'user_id' => $record[0],
                'occupation_id' => $record[1],
                'created_at' => $record[2],
                'updated_at' => $record[3],
            ]);
        }
    }
}
