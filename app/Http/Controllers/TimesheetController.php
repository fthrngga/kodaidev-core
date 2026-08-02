<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Timesheet;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class TimesheetController extends Controller
{
    public function index(Request $request)
    {
        // Get tasks assigned to the current user that are not done
        $tasks = Task::with('project')
            ->where('user_id', $request->user()->id)
            ->where('status', '!=', 'done')
            ->get();

        return Inertia::render('TimesheetLogger', [
            'tasks' => $tasks
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'task_id' => 'required|exists:tasks,id',
            'start_time' => 'required|date',
            'end_time' => 'required|date|after:start_time',
        ]);

        $startTime = Carbon::parse($validated['start_time']);
        $endTime = Carbon::parse($validated['end_time']);
        
        $durationMinutes = $startTime->diffInMinutes($endTime);

        Timesheet::create([
            'task_id' => $validated['task_id'],
            'user_id' => $request->user()->id,
            'start_time' => $startTime,
            'end_time' => $endTime,
            'duration_minutes' => $durationMinutes,
        ]);

        return redirect()->route('timesheets.index')->with('success', 'Timesheet logged successfully.');
    }
}
