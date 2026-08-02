<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index(\Illuminate\Http\Request $request)
    {
        $user = $request->user();
        
        $query = Project::with(['client', 'tasks.user', 'comments.user']);

        if ($user->role === 'client') {
            $client = \App\Models\Client::where('user_id', $user->id)->first();
            if ($client) {
                $query->where('client_id', $client->id);
            } else {
                $query->where('client_id', 0); // No client profile yet, return empty
            }
        }

        $projects = $query->orderBy('id', 'desc')->get();

        return Inertia::render('ProjectBoard', [
            'projects' => $projects
        ]);
    }

    public function storeTask(\Illuminate\Http\Request $request, $projectId)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'estimated_hours' => 'required|numeric|min:0',
        ]);

        \App\Models\Task::create([
            'project_id' => $projectId,
            'user_id' => $request->user()->id,
            'title' => $request->title,
            'status' => 'todo',
            'estimated_hours' => $request->estimated_hours,
        ]);

        $project = \App\Models\Project::findOrFail($projectId);
        $workerRate = $request->user()->hourly_rate ?? 0;
        $project->increment('estimated_cost', ceil($request->estimated_hours * $workerRate));

        return redirect()->route('projects.index')->with('success', 'Task added to project and estimate updated.');
    }

    public function submitEstimation(\Illuminate\Http\Request $request, $projectId)
    {
        $project = \App\Models\Project::findOrFail($projectId);
        if ($request->user()->role !== 'worker') abort(403);
        
        $project->update(['status' => 'waiting_approval']);
        return back()->with('success', 'Estimation submitted to client for approval.');
    }

    public function approveEstimation(\Illuminate\Http\Request $request, $projectId)
    {
        $project = \App\Models\Project::findOrFail($projectId);
        if ($request->user()->role !== 'client') abort(403);
        
        $project->update(['status' => 'active']);
        return back()->with('success', 'Estimation approved! The project is now active.');
    }

    public function storeComment(\Illuminate\Http\Request $request, $projectId)
    {
        $request->validate([
            'message' => 'required|string',
        ]);

        \App\Models\ProjectComment::create([
            'project_id' => $projectId,
            'user_id' => $request->user()->id,
            'message' => $request->message,
        ]);

        return redirect()->route('projects.index')->with('success', 'Comment added.');
    }

    public function stream(\Illuminate\Http\Request $request, $projectId)
    {
        // Close session so we don't block other requests from the same user
        session_write_close();

        return response()->stream(function () use ($projectId) {
            $pdo = \Illuminate\Support\Facades\DB::connection()->getPdo();
            $pdo->exec("LISTEN project_updates_{$projectId}");

            echo "retry: 2000\n\n";
            ob_flush();
            flush();

            $startTime = time();
            while (true) {
                if (connection_aborted() || (time() - $startTime) > 15) {
                    break;
                }

                // Wait for notification for up to 5 seconds
                $notify = $pdo->pgsqlGetNotify(\PDO::FETCH_ASSOC, 5000);
                if ($notify) {
                    echo "data: update\n\n";
                    ob_flush();
                    flush();
                }
            }
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache',
            'Connection' => 'keep-alive',
            'X-Accel-Buffering' => 'no',
        ]);
    }
}
