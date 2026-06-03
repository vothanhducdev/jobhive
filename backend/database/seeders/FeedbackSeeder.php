<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class FeedbackSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            [1, 5, 'Website rất tuyệt! Giao diện sạch sẽ và dễ sử dụng. Cảm ơn team!', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            [2, 4, 'Trang web load nhanh, nhưng tôi nghĩ cần thêm nhiều công việc ở khu vực Đà Nẵng hơn.', '2025-11-06 14:32:45', '2025-11-06 14:32:45'],
            [3, 5, 'Tìm việc rất dễ dàng. Bộ lọc hoạt động chính xác và hữu ích.', '2025-11-06 14:34:10', '2025-11-06 14:34:10'],
            [4, 3, 'Website ổn, nhưng cần cải thiện phần gợi ý công việc phù hợp hơn.', '2025-11-06 14:35:55', '2025-11-06 14:35:55'],
            [5, 4, 'Trải nghiệm mượt mà. Tôi đã nộp hồ sơ thành công chỉ trong vài phút.', '2025-11-06 14:38:20', '2025-11-06 14:38:20']
        ];

        foreach ($data as $record) {
            DB::table('feedbacks')->insert([
                'user_id' => $record[0],
                'rating' => $record[1],
                'comment' => $record[2],
                'created_at' => $record[3],
                'updated_at' => $record[4],
            ]);
        }
        ;
    }
}
