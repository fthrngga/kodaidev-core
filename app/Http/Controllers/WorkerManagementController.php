<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class WorkerManagementController extends Controller
{
    public function index()
    {
        // Eager load tasks to show active projects
        $workers = User::where('role', 'worker')
            ->with(['tasks' => function($query) {
                $query->where('status', '!=', 'done')->with('project');
            }])
            ->get();
            
        return Inertia::render('WorkerManagement/Index', ['workers' => $workers]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'hourly_rate' => 'required|numeric|min:0',
        ]);

        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'worker',
            'hourly_rate' => $request->hourly_rate,
        ]);

        return redirect()->route('workers.index')->with('success', 'Worker added successfully.');
    }

    public function update(Request $request, User $worker)
    {
        $request->validate([
            'hourly_rate' => 'required|numeric|min:0',
        ]);

        $worker->update([
            'hourly_rate' => $request->hourly_rate,
        ]);

        return redirect()->route('workers.index')->with('success', 'Worker rate updated successfully.');
    }

    public function destroy(User $worker)
    {
        try {
            $worker->delete();
            return redirect()->route('workers.index')->with('success', 'Worker deleted successfully.');
        } catch (\Illuminate\Database\QueryException $e) {
            // Check if it's our custom PL/pgSQL Exception
            if ($e->getCode() == 'P0001') {
                return back()->with('error', 'Database Constraint Error: Worker has active unfinished tasks and cannot be deleted.');
            }
            // Fallback for other DB errors
            return back()->with('error', 'Database Error: Could not delete worker.');
        }
    }
}
