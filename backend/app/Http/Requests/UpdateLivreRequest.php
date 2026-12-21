<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $isPatch = $this->isMethod('patch');
        $presence = $isPatch ? ['sometimes', 'required'] : ['required'];

        return [
            'titre' => array_merge($presence, ['string', 'max:255']),
            'auteur' => array_merge($presence, ['string', 'max:150']),
            'prix' => array_merge($presence, ['numeric', 'min:0']),
            'quantite' => array_merge($presence, ['integer', 'min:0']),
        ];
    }
}