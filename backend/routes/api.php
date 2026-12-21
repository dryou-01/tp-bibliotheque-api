<?php

use App\Http\Controllers\Api\LivreController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// API Bibliothèque - Consultation et Création
Route::get('/livres', [LivreController::class, 'index']);
Route::get('/livres/{id}', [LivreController::class, 'show']);
Route::post('/livres', [LivreController::class, 'store']);
Route::post('/livres', [LivreController::class, 'store']);