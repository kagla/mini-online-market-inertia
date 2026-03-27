<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        $orders = auth()->user()
            ->orders()
            ->with('orderItems')
            ->latest()
            ->paginate(10);

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    public function create(): Response|RedirectResponse
    {
        $cartItems = auth()->user()
            ->cartItems()
            ->with('product.category')
            ->get();

        if ($cartItems->isEmpty()) {
            return redirect()->route('cart.index')
                ->with('success', '장바구니가 비어있습니다. 먼저 상품을 담아주세요.');
        }

        $totalAmount = $cartItems->sum(fn ($item) => $item->quantity * $item->product->price);

        return Inertia::render('Orders/Create', [
            'cartItems' => $cartItems,
            'totalAmount' => round($totalAmount, 2),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'shipping_name' => ['required', 'string', 'max:255'],
            'shipping_phone' => ['required', 'string', 'max:20'],
            'shipping_address' => ['required', 'string', 'max:1000'],
        ]);

        $cartItems = auth()->user()
            ->cartItems()
            ->with('product')
            ->get();

        if ($cartItems->isEmpty()) {
            return redirect()->route('cart.index')
                ->withErrors(['cart' => '장바구니가 비어있습니다.']);
        }

        // 재고 확인
        foreach ($cartItems as $item) {
            if ($item->quantity > $item->product->stock_quantity) {
                return back()->withErrors([
                    'stock' => "{$item->product->name}의 재고가 부족합니다. (재고: {$item->product->stock_quantity}개, 요청: {$item->quantity}개)",
                ]);
            }
        }

        $totalAmount = $cartItems->sum(fn ($item) => $item->quantity * $item->product->price);

        $order = DB::transaction(function () use ($validated, $cartItems, $totalAmount) {
            $order = Order::create([
                'user_id' => auth()->id(),
                'total_amount' => $totalAmount,
                'shipping_name' => $validated['shipping_name'],
                'shipping_phone' => $validated['shipping_phone'],
                'shipping_address' => $validated['shipping_address'],
                'status' => 'pending',
            ]);

            foreach ($cartItems as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product->name,
                    'product_price' => $item->product->price,
                    'quantity' => $item->quantity,
                ]);

                Product::where('id', $item->product_id)
                    ->decrement('stock_quantity', $item->quantity);
            }

            auth()->user()->cartItems()->delete();

            return $order;
        });

        return redirect()->route('orders.show', $order)
            ->with('success', '주문이 완료되었습니다!');
    }

    public function show(Order $order): Response
    {
        if ($order->user_id !== auth()->id()) {
            abort(403);
        }

        $order->load('orderItems.product');

        return Inertia::render('Orders/Show', [
            'order' => $order,
        ]);
    }
}
