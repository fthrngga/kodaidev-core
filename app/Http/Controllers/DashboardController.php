<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'super_admin') {
            $activeProjects = Project::where('status', 'active')->count();
            $overdueTasks = Task::where('status', '!=', 'done')
                ->whereHas('project', function($query) {
                    $query->where('deadline_date', '<', now());
                })->count();
            $totalWorkers = \App\Models\User::where('role', 'worker')->count();

            return Inertia::render('Dashboards/SuperAdminDashboard', [
                'metrics' => [
                    'active_projects' => str_pad($activeProjects, 2, '0', STR_PAD_LEFT),
                    'overdue_tasks' => str_pad($overdueTasks, 2, '0', STR_PAD_LEFT),
                    'total_workers' => str_pad($totalWorkers, 2, '0', STR_PAD_LEFT),
                ],
            ]);
        } 
        
        if ($user->role === 'worker') {
            $assignedTasksCount = Task::where('user_id', $user->id)
                ->where('status', '!=', 'done')
                ->count();
            
            $workloadHours = Task::where('user_id', $user->id)
                ->where('status', '!=', 'done')
                ->sum('estimated_hours');

            return Inertia::render('Dashboards/WorkerDashboard', [
                'metrics' => [
                    'assigned_tasks' => str_pad($assignedTasksCount, 2, '0', STR_PAD_LEFT),
                    'workload_hours' => number_format($workloadHours, 1),
                ],
            ]);
        }

        if ($user->role === 'client') {
            $clientProfile = \App\Models\Client::where('user_id', $user->id)->first();
            
            $activeProjects = $clientProfile 
                ? Project::where('client_id', $clientProfile->id)->where('status', 'active')->count()
                : 0;
            
            $pendingRequests = $clientProfile 
                ? \Illuminate\Support\Facades\DB::table('job_requests')->where('client_id', $clientProfile->id)->where('status', 'pending')->count()
                : 0;

            return Inertia::render('Dashboards/ClientDashboard', [
                'metrics' => [
                    'active_projects' => str_pad($activeProjects, 2, '0', STR_PAD_LEFT),
                    'pending_requests' => str_pad($pendingRequests, 2, '0', STR_PAD_LEFT),
                ],
            ]);
        }

        abort(403, 'Role not recognized');
    }
}
