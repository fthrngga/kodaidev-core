<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Timesheet;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function updateStatus(Request $request, Task $task)
    {
        // Validate ownership
        if ($task->user_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        $request->validate([
            'status' => 'required|in:todo,in_progress,done',
            'hours_spent' => 'required_if:status,done|numeric|min:0.1',
        ]);

        $newStatus = $request->status;

        // If marking as done, auto-generate timesheet
        if ($newStatus === 'done' && $task->status !== 'done') {
            $hours = $request->hours_spent;
            $endTime = now();
            $startTime = now()->subMinutes(round($hours * 60));
            
            Timesheet::create([
                'task_id' => $task->id,
                'user_id' => auth()->id(),
                'start_time' => $startTime,
                'end_time' => $endTime,
                'duration_minutes' => round($hours * 60),
            ]);

            // Increment Actual Cost based on logged hours and worker rate, rounded up
            $project = $task->project;
            $workerRate = auth()->user()->hourly_rate ?? 0;
            $project->increment('actual_cost', ceil($hours * $workerRate));
        }

        // Update task status
        $task->update(['status' => $newStatus]);
        
        // Auto-calculate project progress
        $project = $task->project;
        $totalTasks = $project->tasks()->count();
        if ($totalTasks > 0) {
            $completedTasks = $project->tasks()->where('status', 'done')->count();
            $project->update([
                'progress_percentage' => round(($completedTasks / $totalTasks) * 100)
            ]);
        }

        return back()->with('success', 'Task status updated successfully.');
    }
}
