<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');

    // Super Admin Routes
    Route::middleware(['role:super_admin'])->group(function () {
        Route::get('/workers', [\App\Http\Controllers\WorkerManagementController::class, 'index'])->name('workers.index');
        Route::post('/workers', [\App\Http\Controllers\WorkerManagementController::class, 'store'])->name('workers.store');
        Route::put('/workers/{worker}', [\App\Http\Controllers\WorkerManagementController::class, 'update'])->name('workers.update');
        Route::delete('/workers/{worker}', [\App\Http\Controllers\WorkerManagementController::class, 'destroy'])->name('workers.destroy');
    });

    // Worker Routes
    Route::middleware(['role:worker'])->group(function () {
        Route::post('/projects/{projectId}/tasks', [\App\Http\Controllers\ProjectController::class, 'storeTask'])->name('projects.store_task');
        
        Route::patch('/tasks/{task}/status', [\App\Http\Controllers\TaskController::class, 'updateStatus'])->name('tasks.update_status');
        
        Route::post('/job-requests/{id}/accept', [\App\Http\Controllers\JobRequestController::class, 'accept'])->name('job_requests.accept');
    });

    // Client & Worker Shared Routes
    Route::middleware(['role:client,worker'])->group(function () {
        Route::get('/projects', [\App\Http\Controllers\ProjectController::class, 'index'])->name('projects.index');
        Route::get('/projects/{projectId}/stream', [\App\Http\Controllers\ProjectController::class, 'stream'])->name('projects.stream');
        Route::post('/projects/{projectId}/comments', [\App\Http\Controllers\ProjectController::class, 'storeComment'])->name('projects.store_comment');
        Route::patch('/projects/{project}/submit-estimation', [\App\Http\Controllers\ProjectController::class, 'submitEstimation'])->name('projects.submit_estimation');
        Route::patch('/projects/{project}/approve-estimation', [\App\Http\Controllers\ProjectController::class, 'approveEstimation'])->name('projects.approve_estimation');
        Route::get('/job-requests/stream', [\App\Http\Controllers\JobRequestController::class, 'stream'])->name('job_requests.stream');
        Route::get('/job-requests', [\App\Http\Controllers\JobRequestController::class, 'index'])->name('job_requests.index');
    });

    // Client Routes
    Route::middleware(['role:client'])->group(function () {
        Route::post('/job-requests', [\App\Http\Controllers\JobRequestController::class, 'store'])->name('job_requests.store');
    });

    // Profiling Route (Accessible to Super Admin for demo, or anyone for LSP)
    Route::get('/profiling', [\App\Http\Controllers\ProfilingController::class, 'index'])->name('profiling.index');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
