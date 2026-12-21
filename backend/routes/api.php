<?php

use App\Http\Controllers\Api\LivreController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// API Bibliothèque - CRUD complet
Route::get('/livres', [LivreController::class, 'index']);
Route::get('/livres/{id}', [LivreController::class, 'show']);
Route::post('/livres', [LivreController::class, 'store']);
Route::put('/livres/{id}', [LivreController::class, 'update']);
Route::patch('/livres/{id}', [LivreController::class, 'update']);
Route::delete('/livres/{id}', [LivreController::class, 'destroy']);