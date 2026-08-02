<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Super Admin
        $superAdmin = User::create([
            'name' => 'Super Admin',
            'email' => 'admin@kodai.dev',
            'password' => bcrypt('11223344'),
            'role' => 'super_admin',
            'hourly_rate' => 0,
        ]);

        // 2. Workers
        $worker1 = User::create([
            'name' => 'Fathur',
            'email' => 'fathur@kodai.dev',
            'password' => bcrypt('11223344'),
            'role' => 'worker',
            'hourly_rate' => 50.00,
        ]);

        $worker2 = User::create([
            'name' => 'Raihan',
            'email' => 'raihan@kodai.dev',
            'password' => bcrypt('11223344'),
            'role' => 'worker',
            'hourly_rate' => 45.00,
        ]);

        // 3. Client Users
        $clientUser1 = User::create([
            'name' => 'Acme Representative',
            'email' => 'contact@acme.corp',
            'password' => bcrypt('11223344'),
            'role' => 'client',
        ]);

        $clientUser2 = User::create([
            'name' => 'Globex Individual',
            'email' => 'info@globex.inc',
            'password' => bcrypt('password'),
            'role' => 'client',
        ]);

        // 4. Client Profiles
        $client1 = \App\Models\Client::create([
            'user_id' => $clientUser1->id,
            'name' => 'Acme Contact',
            'company' => 'Acme Corp',
            'email' => 'contact@acme.corp',
        ]);

        $client2 = \App\Models\Client::create([
            'user_id' => $clientUser2->id,
            'name' => 'Globex Individual',
            'company' => null, // Optional company as requested
            'email' => 'info@globex.inc',
        ]);

        // 5. Job Requests (Test the audit trigger)
        $jobRequest1 = \Illuminate\Support\Facades\DB::table('job_requests')->insertGetId([
            'client_id' => $client1->id,
            'title' => 'Urgent: Fix E-Commerce Bug',
            'description' => 'The checkout button is not working on mobile.',
            'status' => 'pending',
        ]);

        // Update to accepted to trigger audit log
        \Illuminate\Support\Facades\DB::table('job_requests')
            ->where('id', $jobRequest1)
            ->update([
                'status' => 'accepted', 
                'worker_id' => $worker1->id
            ]);

        // 6. Projects
        $project1 = \App\Models\Project::create([
            'client_id' => $client1->id,
            'name' => 'E-Commerce Redesign',
            'status' => 'active',
            'progress_percentage' => 0,
            'deadline_date' => now()->addMonths(2),
            'budget' => 15000.00,
        ]);

        // 7. Tasks
        $task1 = \App\Models\Task::create([
            'project_id' => $project1->id,
            'user_id' => $worker1->id,
            'title' => 'Design Database Schema',
            'status' => 'todo',
            'estimated_hours' => 8,
        ]);

        $task3 = \App\Models\Task::create([
            'project_id' => $project1->id,
            'user_id' => $worker1->id,
            'title' => 'Create Initial UI Wireframes',
            'status' => 'done',
            'estimated_hours' => 5,
        ]);

        // 8. Timesheets
        \App\Models\Timesheet::create([
            'task_id' => $task3->id,
            'user_id' => $worker1->id,
            'start_time' => now()->subDays(2)->setTime(9, 0),
            'end_time' => now()->subDays(2)->setTime(14, 0),
            'duration_minutes' => 300, // 5 hours
        ]);
    }
}
