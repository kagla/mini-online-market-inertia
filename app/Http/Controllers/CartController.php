<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function index(): Response
    {
        $cartItems = auth()->user()
            ->cartItems()
            ->with('product.category')
            ->get();

        $totalAmount = $cartItems->sum(fn ($item) => $item->quantity * $item->product->price);

        return Inertia::render('Cart/Index', [
            'cartItems' => $cartItems,
            'totalAmount' => round($totalAmount, 2),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'product_id' => ['required', 'exists:products,id'],
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        $product = Product::findOrFail($validated['product_id']);

        $existing = CartItem::where('user_id', auth()->id())
            ->where('product_id', $product->id)
            ->first();

        $currentQty = $existing ? $existing->quantity : 0;
        $requestedQty = $currentQty + $validated['quantity'];

        if ($requestedQty > $product->stock_quantity) {
            return back()->withErrors([
                'quantity' => "재고가 부족합니다. (재고: {$product->stock_quantity}개, 장바구니: {$currentQty}개)",
            ]);
        }

        if ($existing) {
            $existing->update(['quantity' => $requestedQty]);
        } else {
            CartItem::create([
                'user_id' => auth()->id(),
                'product_id' => $product->id,
                'quantity' => $validated['quantity'],
            ]);
        }

        return back()->with('success', "{$product->name}을(를) 장바구니에 담았습니다.");
    }

    public function update(Request $request, CartItem $cartItem): RedirectResponse
    {
        if ($cartItem->user_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1'],
        ]);

        if ($validated['quantity'] > $cartItem->product->stock_quantity) {
            return back()->withErrors([
                'quantity' => "재고가 부족합니다. (재고: {$cartItem->product->stock_quantity}개)",
            ]);
        }

        $cartItem->update(['quantity' => $validated['quantity']]);

        return redirect()->route('cart.index');
    }

    public function destroy(CartItem $cartItem): RedirectResponse
    {
        if ($cartItem->user_id !== auth()->id()) {
            abort(403);
        }

        $cartItem->delete();

        return redirect()->route('cart.index')->with('success', '상품이 장바구니에서 제거되었습니다.');
    }
}
