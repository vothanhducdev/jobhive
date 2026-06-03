<?php

namespace Database\Seeders;

use DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class OccupationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            [2, 1, 1, 'Senior ReactJS Developer', 'We are looking for a Senior ReactJS Developer to join our team. You will be responsible for developing and maintaining our web applications.', 'React, Redux, JavaScript, HTML5, CSS3', '$2500 - $4000', '13th month salary, Private health insurance, 20 days annual leave', 'Senior', 'Full-time', 'Onsite', '2025-12-31', '2025-11-01 02:00:00', '2025-11-06 14:32:45'],
            [1, 1, 1, 'PHP Developer (ZaloPay)', 'Join our ZaloPay team to build and scale our payment gateway. We are looking for experienced PHP developers.', 'PHP, Laravel, MySQL, REST API', '$1500 - $3000', 'Free lunch, Gym access, Performance bonus', 'Mid', 'Full-time', 'Remote', '2025-12-15', '2025-11-05 07:30:00', '2025-11-06 14:32:45'],
            [3, 2, 2, 'Digital Marketing Manager', 'Tiki is seeking a data-driven Digital Marketing Manager to lead our online campaigns across all channels.', 'SEO, SEM, Google Analytics, Facebook Ads', 'Thỏa thuận', 'Stock options, Team building, Flexible working hours', 'Mid', 'Full-time', 'Hybrid', '2025-11-30', '2025-11-03 04:00:00', '2025-11-06 14:32:45'],
            [9, 3, 2, 'Financial Analyst Intern', 'Techcombank is hiring Financial Analyst Interns. This is a great opportunity to learn from industry experts.', 'Finance, Excel, SQL, Data Analysis', '$200 - $300', 'Training program, Opportunity to become full-time staff', 'Entry', 'Internship', 'Onsite', '2025-12-10', '2025-11-06 01:00:00', '2025-11-06 14:32:45'],
            [7, 1, 3, 'QA/QC Engineer', 'KMS Technology is looking for a meticulous QA/QC Engineer to ensure the quality of our software products.', 'Manual Testing, Automation Testing, Selenium, Jira', '$1200 - $2200', 'Premium healthcare, Flexible hours, English classes', 'Mid', 'Contract', 'Remote', '2025-12-01', '2025-11-04 10:00:00', '2025-11-06 14:32:45']
        ];

        foreach ($data as $record) {
            DB::table('occupations')->insert([
                'company_id' => $record[0],
                'category_id' => $record[1],
                'location_id' => $record[2],
                'title' => $record[3],
                'description' => $record[4],
                'skills' => $record[5],
                'salary' => $record[6],
                'perks' => $record[7],
                'experience_level' => $record[8],
                'occupation_type' => $record[9],
                'occupation_option' => $record[10],
                'deadline' => $record[11],
                'created_at' => $record[12],
                'updated_at' => $record[13],
            ]);
        }
    }
}
