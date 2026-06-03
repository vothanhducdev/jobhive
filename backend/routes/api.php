<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::apiResource('categories', App\Http\Controllers\CategoryController::class);
Route::apiResource('occupations', App\Http\Controllers\OccupationController::class);
Route::apiResource('applications', App\Http\Controllers\ApplicationController::class)->middleware('auth:sanctum');;
Route::apiResource('companies', App\Http\Controllers\CompanyController::class);
Route::apiResource('feedbacks', App\Http\Controllers\FeedbackController::class)->except(['store']);
Route::post('feedbacks', [App\Http\Controllers\FeedbackController::class, 'store'])->middleware('auth:sanctum');
Route::apiResource('locations', App\Http\Controllers\LocationController::class);
Route::apiResource('locations', App\Http\Controllers\LocationController::class);
Route::apiResource('savedoccupations', App\Http\Controllers\SavedOccupationController::class)->middleware('auth:sanctum');
Route::apiResource('users', App\Http\Controllers\UserController::class);
Route::middleware('auth:sanctum')->get('/applications/user/{id}', [App\Http\Controllers\ApplicationController::class, 'showByUser']);

// Admin routes group
Route::prefix('admin')->group(function () {
    // Define API resource routes for Admin Occupation resource
    Route::apiResource('categories', App\Http\Controllers\Admin\CategoryController::class);
    Route::apiResource('occupations', App\Http\Controllers\Admin\OccupationController::class);

    Route::apiResource('applications', App\Http\Controllers\Admin\ApplicationController::class);
    Route::apiResource('companies', App\Http\Controllers\Admin\CompanyController::class);
    Route::apiResource('feedbacks', App\Http\Controllers\Admin\FeedbackController::class);
    Route::apiResource('locations', App\Http\Controllers\Admin\LocationController::class);
    Route::apiResource('savedoccupations', App\Http\Controllers\Admin\SavedOccupationController::class);
    Route::apiResource('users', App\Http\Controllers\Admin\UserController::class);

});

Route::post('register', [AuthController::class, 'register'] );
Route::post('login', [AuthController::class, 'login'] );

Route::middleware('auth:sanctum') ->group( function() {
    Route::get('profile', [AuthController::class, 'profile'] );
    Route::post('logout', [AuthController::class, 'logout'] );
});