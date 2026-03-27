import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

function formatPrice(price) {
    return Number(price).toLocaleString('ko-KR') + '원';
}

export default function Show({ product }) {
    const { auth } = usePage().props;
    const outOfStock = product.stock_quantity <= 0;
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);

    function addToCart() {
        if (!auth.user) {
            router.visit(route('login'));
            return;
        }
        setAdding(true);
        router.post(route('cart.store'), { product_id: product.id, quantity }, {
            preserveScroll: true,
            onFinish: () => setAdding(false),
        });
    }

    const Layout = auth.user ? AuthenticatedLayout : ({ children }) => (
        <div className="min-h-screen bg-gray-100">
            <nav className="border-b border-gray-100 bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="text-lg font-bold text-gray-800">미니 마켓</Link>
                    <div className="flex items-center gap-4">
                        <Link href={route('products.index')} className="text-sm font-medium text-gray-600 hover:text-gray-900">상품 목록</Link>
                        <Link href={route('login')} className="text-sm font-medium text-gray-600 hover:text-gray-900">로그인</Link>
                    </div>
                </div>
            </nav>
            {children}
        </div>
    );

    return (
        <Layout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">상품 상세</h2>}>
            <Head title={product.name} />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {/* 뒤로가기 */}
                    <Link
                        href={route('products.index')}
                        className="mb-6 inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
                    >
                        <svg className="mr-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        목록으로
                    </Link>

                    {usePage().props.errors?.quantity && (
                        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {usePage().props.errors.quantity}
                        </div>
                    )}

                    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                        <div className="md:flex">
                            {/* 이미지 */}
                            <div className="md:w-1/2">
                                <div className="aspect-square bg-gray-100">
                                    <img
                                        src={product.image_url || 'https://via.placeholder.com/600x600?text=No+Image'}
                                        alt={product.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* 정보 */}
                            <div className="flex flex-col justify-between p-6 md:w-1/2 md:p-8">
                                <div>
                                    {product.category && (
                                        <span className="mb-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                            {product.category.name}
                                        </span>
                                    )}
                                    <h1 className="mb-4 text-2xl font-bold text-gray-900">{product.name}</h1>
                                    <p className="mb-6 text-3xl font-extrabold text-blue-600">
                                        {formatPrice(product.price)}
                                    </p>
                                    <div className="mb-6 border-t border-gray-100 pt-4">
                                        <p className="leading-relaxed text-gray-600">{product.description}</p>
                                    </div>
                                    <div className="mb-6">
                                        {outOfStock ? (
                                            <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
                                                품절
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                                                재고 {product.stock_quantity}개
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* 수량 + 장바구니 */}
                                <div>
                                    {!outOfStock && (
                                        <div className="mb-4">
                                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                                수량
                                            </label>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                    className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50"
                                                >
                                                    -
                                                </button>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    max={product.stock_quantity}
                                                    value={quantity}
                                                    onChange={(e) => {
                                                        const v = Math.max(1, Math.min(product.stock_quantity, Number(e.target.value) || 1));
                                                        setQuantity(v);
                                                    }}
                                                    className="h-10 w-20 rounded-md border-gray-300 text-center text-sm"
                                                />
                                                <button
                                                    onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                                                    className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50"
                                                >
                                                    +
                                                </button>
                                                <span className="ml-2 text-sm text-gray-400">
                                                    소계: {formatPrice(product.price * quantity)}
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    <button
                                        onClick={addToCart}
                                        disabled={outOfStock || adding}
                                        className={`w-full rounded-lg py-3 text-sm font-semibold transition ${
                                            outOfStock
                                                ? 'cursor-not-allowed bg-gray-200 text-gray-400'
                                                : adding
                                                  ? 'bg-blue-400 text-white'
                                                  : 'bg-blue-600 text-white hover:bg-blue-700'
                                        }`}
                                    >
                                        {outOfStock ? '품절된 상품입니다' : adding ? '담는 중...' : '장바구니 담기'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
