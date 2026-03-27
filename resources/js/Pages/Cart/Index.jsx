import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

function formatPrice(price) {
    return Number(price).toLocaleString('ko-KR') + '원';
}

function CartItemRow({ item }) {
    const product = item.product;

    function updateQuantity(newQty) {
        if (newQty < 1 || newQty > product.stock_quantity) return;
        router.patch(route('cart.update', item.id), { quantity: newQty }, { preserveScroll: true });
    }

    function removeItem() {
        router.delete(route('cart.destroy', item.id), { preserveScroll: true });
    }

    return (
        <tr className="border-b border-gray-100">
            <td className="py-4 pr-4">
                <div className="flex items-center gap-4">
                    <Link href={route('products.show', product.id)}>
                        <img
                            src={product.image_url || 'https://via.placeholder.com/80x80?text=No+Image'}
                            alt={product.name}
                            className="h-16 w-16 rounded-md object-cover"
                            loading="lazy"
                        />
                    </Link>
                    <div>
                        <Link
                            href={route('products.show', product.id)}
                            className="text-sm font-medium text-gray-900 hover:text-blue-600"
                        >
                            {product.name}
                        </Link>
                        <p className="text-xs text-gray-400">{product.category?.name}</p>
                    </div>
                </div>
            </td>
            <td className="py-4 text-sm text-gray-600">{formatPrice(product.price)}</td>
            <td className="py-4">
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => updateQuantity(item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        -
                    </button>
                    <input
                        type="number"
                        min="1"
                        max={product.stock_quantity}
                        value={item.quantity}
                        onChange={(e) => updateQuantity(Number(e.target.value) || 1)}
                        className="h-8 w-14 rounded border-gray-300 text-center text-sm"
                    />
                    <button
                        onClick={() => updateQuantity(item.quantity + 1)}
                        disabled={item.quantity >= product.stock_quantity}
                        className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 text-sm text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        +
                    </button>
                </div>
            </td>
            <td className="py-4 text-sm font-semibold text-gray-900">
                {formatPrice(product.price * item.quantity)}
            </td>
            <td className="py-4 text-right">
                <button
                    onClick={removeItem}
                    className="text-sm text-red-500 hover:text-red-700"
                >
                    삭제
                </button>
            </td>
        </tr>
    );
}

export default function Index({ cartItems, totalAmount }) {
    const { flash } = usePage().props;
    const isEmpty = cartItems.length === 0;

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">장바구니</h2>}
        >
            <Head title="장바구니" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {isEmpty ? (
                        <div className="rounded-lg border border-gray-200 bg-white py-20 text-center">
                            <svg className="mx-auto mb-4 h-16 w-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                            </svg>
                            <p className="mb-4 text-lg text-gray-500">장바구니가 비어있습니다</p>
                            <Link
                                href={route('products.index')}
                                className="inline-block rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                쇼핑하러 가기
                            </Link>
                        </div>
                    ) : (
                        <div className="lg:flex lg:gap-6">
                            {/* 아이템 목록 */}
                            <div className="flex-1 rounded-lg border border-gray-200 bg-white p-6">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-200 text-left text-xs font-medium uppercase text-gray-500">
                                            <th className="pb-3">상품</th>
                                            <th className="pb-3">단가</th>
                                            <th className="pb-3">수량</th>
                                            <th className="pb-3">소계</th>
                                            <th className="pb-3 text-right"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cartItems.map((item) => (
                                            <CartItemRow key={item.id} item={item} />
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* 주문 요약 */}
                            <div className="mt-6 shrink-0 lg:mt-0 lg:w-72">
                                <div className="sticky top-6 rounded-lg border border-gray-200 bg-white p-6">
                                    <h3 className="mb-4 text-sm font-semibold text-gray-900">주문 요약</h3>
                                    <div className="space-y-2 border-b border-gray-100 pb-4">
                                        <div className="flex justify-between text-sm text-gray-600">
                                            <span>상품 수</span>
                                            <span>{cartItems.length}종</span>
                                        </div>
                                        <div className="flex justify-between text-sm text-gray-600">
                                            <span>총 수량</span>
                                            <span>{cartItems.reduce((s, i) => s + i.quantity, 0)}개</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-4">
                                        <span className="text-sm font-medium text-gray-900">총 금액</span>
                                        <span className="text-2xl font-extrabold text-blue-600">
                                            {formatPrice(totalAmount)}
                                        </span>
                                    </div>
                                    <Link
                                        href={route('orders.create')}
                                        className="block w-full rounded-lg bg-blue-600 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
                                    >
                                        주문하기
                                    </Link>
                                    <Link
                                        href={route('products.index')}
                                        className="mt-3 block text-center text-sm text-gray-500 hover:text-gray-700"
                                    >
                                        쇼핑 계속하기
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
