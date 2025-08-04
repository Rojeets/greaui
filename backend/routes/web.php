<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/api/reviews', [App\Http\Controllers\userReviewcontroller::class, 'index'])->name('reviews.index');
Route::get('api/properties', [App\Http\Controllers\PropertyController::class, 'index'])->name('properties.index');
Route::get('api/agents', [App\Http\Controllers\AgentsController::class, 'index'])->name('agents.index');
