<?php

namespace App\Http\Controllers;
use App\Models\Review;
use Illuminate\Http\Request;

class userReviewcontroller extends Controller
{
    public function index()
    {
        // Eager load 'user' if you have a relation and want author info
        $reviews = Review::with('user')->get();

        return response()->json($reviews);
    }
}
    