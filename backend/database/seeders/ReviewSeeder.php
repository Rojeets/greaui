<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void{
        DB::table('reviews')->insert([
            [
                'review_text' => 'Good experience overall, but delivery was a bit late.',
                'rating' => 4,
                'user_id' => 12,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'review_text' => 'Average quality, not as expected.',
                'rating' => 3,
                'user_id' => 3,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'review_text' => 'Really disappointed with the customer support.',
                'rating' => 2,
                'user_id' => 4,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'review_text' => 'Terrible experience. Would not recommend.',
                'rating' => 1,
                'user_id' => 5,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

    }
}
