<?php

namespace Database\Seeders;

use DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ApplicationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            [
                1,
                1,
                'Le Van C',
                'levanc@email.com',
                '/resumes/cv_le_van_c_react.pdf',
                'I am very interested in the Senior ReactJS Developer position. With 5 years of experience, I believe I am a strong fit.',
                '2025-11-06 14:32:45',
                '2025-11-06 14:32:45'
            ],

            [
                2,
                2,
                'Nguyen Thi D',
                'nguyenthid@email.com',
                '/resumes/cv_nguyen_thi_d_marketing.pdf',
                'I am excited to apply for the Marketing Specialist role. I have strong experience in digital ads and content strategy.',
                '2025-11-06 14:35:10',
                '2025-11-06 14:35:10'
            ],

            [
                3,
                3,
                'Pham Van E',
                'phamvane@email.com',
                '/resumes/cv_pham_van_e_finance.pdf',
                'I am applying for the Financial Analyst position. I have 3 years of experience in financial modeling and reporting.',
                '2025-11-06 14:37:22',
                '2025-11-06 14:37:22'
            ],

            [
                4,
                2,
                'Tran Thi F',
                'tranthif@email.com',
                '/resumes/cv_tran_thi_f_healthcare.pdf',
                'Interested in the Healthcare Administrator role. I bring a background in medical operations and patient services.',
                '2025-11-06 14:40:05',
                '2025-11-06 14:40:05'
            ],

            [
                1,
                3,
                'Hoang Van G',
                'hoangvang@email.com',
                '/resumes/cv_hoang_van_g_react.pdf',
                'Applying for the React Developer role. I have strong skills in React, Redux, and REST API integration.',
                '2025-11-06 14:42:18',
                '2025-11-06 14:42:18'
            ],

            [
                2,
                5,
                'Do Thi H',
                'dothih@email.com',
                '/resumes/cv_do_thi_h_marketing.pdf',
                'I am passionate about digital marketing and believe I can contribute to your team with creativity and data-driven insights.',
                '2025-11-06 14:45:33',
                '2025-11-06 14:45:33'
            ]
        ];

        foreach ($data as $record) {
            DB::table('applications')->insert([
                'user_id' => $record[0],
                'occupation_id' => $record[1],
                'name' => $record[2],
                'email' => $record[3],
                'resume_file_path' => $record[4],
                'cover_letter' => $record[5],
                'created_at' => $record[6],
                'updated_at' => $record[7],
            ]);
        }
    }
}
