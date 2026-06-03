<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            ['Nguyen Van A', 'nguyenvana@email.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            ['Tran Thi B', 'tranthib@email.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            ['Le Van C', 'levanc@email.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-06 14:34:10', '2025-11-06 14:34:10'],
            ['Pham Thi D', 'phamthid@email.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-06 14:35:22', '2025-11-06 14:35:22'],
            ['Hoang Van E', 'hoangvane@email.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '2025-11-06 14:36:45', '2025-11-06 14:36:45'],
        ];

        foreach ($data as $record) {
            DB::table('users')->insert(
                [
                    'name' => $record[0],
                    'email' => $record[1],
                    'password' => $record[2],
                    'created_at' => $record[3],
                    'updated_at' => $record[4]
                ]
            );
        }
    }
}
