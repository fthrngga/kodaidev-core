<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Display the user's profile form.
     */
    public function edit(Request $request): Response
    {
        return Inertia::render('Profile/Edit', [
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => session('status'),
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $user = $request->user();
        $user->fill($request->validated());

        $rateChanged = $user->isDirty('hourly_rate');
        $newRate = $user->hourly_rate;

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();

        // Recalculate costs for all projects if rate changed
        if ($rateChanged) {
            $projectIds = \App\Models\Task::where('user_id', $user->id)->pluck('project_id')->unique();
            
            foreach($projectIds as $projectId) {
                $project = \App\Models\Project::find($projectId);
                if (!$project) continue;
                
                // Recalculate estimated_cost
                $totalEstimatedHours = $project->tasks()->sum('estimated_hours');
                $project->estimated_cost = ceil($totalEstimatedHours * $newRate);
                
                // Recalculate actual_cost
                $totalMinutes = \App\Models\Timesheet::where('user_id', $user->id)
                    ->whereIn('task_id', $project->tasks()->pluck('id'))
                    ->sum('duration_minutes');
                
                $project->actual_cost = ceil(($totalMinutes / 60) * $newRate);
                
                $project->save();
            }
        }

        return Redirect::route('profile.edit');
    }

    /**
     * Delete the user's account.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Redirect::to('/');
    }
}
