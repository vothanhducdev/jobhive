<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Company>
 */
class CompanyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $industries = ["Ngân hàng", "Bất động sản", "Xây dựng", "IT - Phần mềm", "Tài chính", "Bán lẻ", "Thương mại điện tử", "Logistics - Cảng biển"];
        return [
            'name' => $this->faker->company,
            'description' => $this->faker->paragraph,
            'logo_url' => $this->faker->imageUrl(640, 480, 'business'),
            'website' => $this->faker->url,
            'address' => $this->faker->address,
            'industry' => $industries[array_rand($industries)],
            'cover' => $this->faker->imageUrl(1920, 1080, 'business'),
            'is_pro' => $this->faker->boolean,
            'logo_color' => $this->faker->hexColor,
        ];
    }
}
