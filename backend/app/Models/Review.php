<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'review_text',
        'rating',
        'user_id',
    ];

    // Define relation to User model (assuming you have a User model)
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
