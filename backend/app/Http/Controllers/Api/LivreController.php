<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Models\Livre;
use Illuminate\Http\JsonResponse;

class LivreController extends Controller
{
    // GET /api/livres
    public function index(): JsonResponse
    {
        $livres = Livre::orderBy('id', 'desc')->get();

        return response()->json([
            'data' => LivreResource::collection($livres),
        ], 200);
    }

    // GET /api/livres/{id}
    public function show(int $id): JsonResponse
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable.',
            ], 404);
        }

        return response()->json([
            'data' => new LivreResource($livre),
        ], 200);
    }

    // POST /api/livres
    public function store(StoreLivreRequest $request): JsonResponse
    {
        $livre = Livre::create($request->validated());

        return response()->json([
            'message' => 'Livre ajouté avec succès.',
            'data' => new LivreResource($livre),
        ], 201);
    }

    // PUT / PATCH /api/livres/{id}
    public function update(UpdateLivreRequest $request, int $id): JsonResponse
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable.',
            ], 404);
        }

        $livre->update($request->validated());

        return response()->json([
            'message' => 'Livre modifié avec succès.',
            'data' => new LivreResource($livre),
        ], 200);
    }

    // DELETE /api/livres/{id}
    public function destroy(int $id): JsonResponse
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json([
                'message' => 'Livre introuvable.',
            ], 404);
        }

        $livre->delete();

        return response()->json([
            'message' => 'Livre supprimé avec succès.',
        ], 200);
    }
}