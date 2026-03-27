<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Product::with('category');

        if ($request->filled('category_id')) {
            $query->byCategory($request->integer('category_id'));
        }

        $query->priceRange(
            $request->filled('min_price') ? (float) $request->min_price : null,
            $request->filled('max_price') ? (float) $request->max_price : null,
        );

        $query->when($request->input('sort'), function ($q, $sort) {
            match ($sort) {
                'price_asc' => $q->orderBy('price', 'asc'),
                'price_desc' => $q->orderBy('price', 'desc'),
                default => $q->latest(),
            };
        }, fn ($q) => $q->latest());

        return Inertia::render('Products/Index', [
            'products' => $query->paginate(12)->withQueryString(),
            'categories' => Category::orderBy('name')->get(),
            'filters' => $request->only(['category_id', 'min_price', 'max_price', 'sort']),
        ]);
    }

    public function show(Product $product): Response
    {
        $product->load('category');

        return Inertia::render('Products/Show', [
            'product' => $product,
        ]);
    }
}
