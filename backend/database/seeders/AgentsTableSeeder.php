<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Seeder;

class AgentsTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('agents')->insert([
            [
                'name' => 'Sarah Johnson',
                'title' => 'Senior Real Estate Agent',
                'email' => 'sarah@example.com',
                'phone' => '+977-9800000001',
                'image' => 'agents/sarah.jpg', // save in public/storage/agents/
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Mark Thompson',
                'title' => 'Property Consultant',
                'email' => 'mark@example.com',
                'phone' => '+977-9800000002',
                'image' => 'agents/mark.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Emily Carter',
                'title' => 'Residential Specialist',
                'email' => 'emily@example.com',
                'phone' => '+977-9800000003',
                'image' => 'agents/emily.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

    }
}
