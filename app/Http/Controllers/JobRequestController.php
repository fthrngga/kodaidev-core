<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class JobRequestController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'client') {
            $client = \App\Models\Client::where('user_id', $user->id)->first();
            $requests = DB::table('job_requests')->where('client_id', $client->id)->get();
            return Inertia::render('JobRequests/ClientIndex', ['jobRequests' => $requests]);
        }

        if ($user->role === 'worker') {
            // Worker sees pending requests
            $requests = DB::table('job_requests')
                ->join('clients', 'job_requests.client_id', '=', 'clients.id')
                ->where('job_requests.status', 'pending')
                ->select('job_requests.*', 'clients.name as client_name')
                ->get();
            return Inertia::render('JobRequests/WorkerIndex', ['pendingRequests' => $requests]);
        }
        
        abort(403);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'budget' => 'nullable|numeric|min:0',
        ]);

        $client = \App\Models\Client::where('user_id', $request->user()->id)->first();

        $jobRequest = \App\Models\JobRequest::create([
            'client_id' => $client->id,
            'worker_id' => $request->worker_id,
            'title' => $request->title,
            'description' => $request->description,
            'budget' => $request->budget ?: null,
            'status' => 'pending',
        ]);

        \Illuminate\Support\Facades\DB::connection()->getPdo()->exec("NOTIFY job_requests_user_{$request->worker_id}");
        \Illuminate\Support\Facades\DB::connection()->getPdo()->exec("NOTIFY job_requests_user_{$request->user()->id}");

        return redirect()->route('job_requests.index')->with('success', 'Job request sent successfully.');
    }

    public function accept(Request $request, $id)
    {
        $user = $request->user();
        if ($user->role !== 'worker') {
            abort(403);
        }

        $jobRequest = null;
        DB::transaction(function () use ($id, $user, &$jobRequest) {
            $jobRequest = \App\Models\JobRequest::where('id', $id)->where('status', 'pending')->first();
            
            if (!$jobRequest) {
                return;
            }

            // Update Job Request
            $jobRequest->update([
                'status' => 'accepted',
                'worker_id' => $user->id,
            ]);

            // Convert to Project - Now in 'estimating' phase
            $project = \App\Models\Project::create([
                'client_id' => $jobRequest->client_id,
                'name' => $jobRequest->title,
                'status' => 'estimating',
                'progress_percentage' => 0,
                'deadline_date' => now()->addMonths(1), // Default deadline
                'budget' => $jobRequest->budget, // Client's budget limit
            ]);

            // Create initial planning task
            \App\Models\Task::create([
                'project_id' => $project->id,
                'user_id' => $user->id,
                'title' => 'Initial Planning & Setup: ' . $jobRequest->title,
                'status' => 'todo',
                'estimated_hours' => 2,
            ]);

            // Force recalculate estimated cost based on initial task, rounded up
            $estimatedCost = ceil(2 * $user->hourly_rate);
            $project->update(['estimated_cost' => $estimatedCost]);
        });

        $clientUserId = $jobRequest->client->user_id;
        \Illuminate\Support\Facades\DB::connection()->getPdo()->exec("NOTIFY job_requests_user_{$user->id}");
        if ($clientUserId) {
            \Illuminate\Support\Facades\DB::connection()->getPdo()->exec("NOTIFY job_requests_user_{$clientUserId}");
        }

        return redirect()->route('job_requests.index')->with('success', 'Job request accepted. Project created.');
    }
    public function stream(Request $request)
    {
        session_write_close();
        $userId = $request->user()->id;

        return response()->stream(function () use ($userId) {
            $pdo = \Illuminate\Support\Facades\DB::connection()->getPdo();
            $pdo->exec("LISTEN job_requests_user_{$userId}");

            echo "retry: 2000\n\n";
            ob_flush();
            flush();

            $startTime = time();
            while (true) {
                if (connection_aborted() || (time() - $startTime) > 15) break;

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
