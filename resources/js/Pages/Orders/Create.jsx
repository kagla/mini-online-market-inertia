import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

function formatPrice(price) {
    return Number(price).toLocaleString('ko-KR') + '원';
}

export default function Create({ cartItems, totalAmount }) {
    const { data, setData, post, processing, errors } = useForm({
        shipping_name: '',
        shipping_phone: '',
        shipping_address: '',
    });

    function submit(e) {
        e.preventDefault();
        post(route('orders.store'));
    }

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">주문하기</h2>}
        >
            <Head title="주문하기" />

            <div className="py-8">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {(errors.cart || errors.stock) && (
                        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {errors.cart || errors.stock}
                        </div>
                    )}

                    <div className="lg:flex lg:gap-6">
                        {/* 배송 정보 */}
                        <div className="flex-1">
                            <form onSubmit={submit} id="orderForm">
                                <div className="rounded-lg border border-gray-200 bg-white p-6">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900">배송 정보</h3>

                                    <div className="mb-4">
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            받는 사람 <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.shipping_name}
                                            onChange={(e) => setData('shipping_name', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            placeholder="홍길동"
                                        />
                                        {errors.shipping_name && (
                                            <p className="mt-1 text-xs text-red-500">{errors.shipping_name}</p>
                                        )}
                                    </div>

                                    <div className="mb-4">
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            연락처 <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            value={data.shipping_phone}
                                            onChange={(e) => setData('shipping_phone', e.target.value)}
                                            className="block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            placeholder="010-1234-5678"
                                        />
                                        {errors.shipping_phone && (
                                            <p className="mt-1 text-xs text-red-500">{errors.shipping_phone}</p>
                                        )}
                                    </div>

                                    <div className="mb-4">
                                        <label className="mb-1 block text-sm font-medium text-gray-700">
                                            배송 주소 <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            value={data.shipping_address}
                                            onChange={(e) => setData('shipping_address', e.target.value)}
                                            rows={3}
                                            className="block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                            placeholder="서울특별시 강남구 역삼동 123-45"
                                        />
                                        {errors.shipping_address && (
                                            <p className="mt-1 text-xs text-red-500">{errors.shipping_address}</p>
                                        )}
                                    </div>
                                </div>
                            </form>

                            {/* 주문 상품 목록 */}
                            <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                                    주문 상품 ({cartItems.length}종)
                                </h3>
                                <div className="divide-y divide-gray-100">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex items-center gap-4 py-3">
                                            <img
                                                src={item.product.image_url || 'https://via.placeholder.com/60x60?text=No'}
                                                alt={item.product.name}
                                                className="h-14 w-14 rounded object-cover"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="truncate text-sm font-medium text-gray-900">
                                                    {item.product.name}
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    {formatPrice(item.product.price)} × {item.quantity}개
                                                </p>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-900">
                                                {formatPrice(item.product.price * item.quantity)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* 주문 요약 사이드바 */}
                        <div className="mt-6 shrink-0 lg:mt-0 lg:w-72">
                            <div className="sticky top-6 rounded-lg border border-gray-200 bg-white p-6">
                                <h3 className="mb-4 text-sm font-semibold text-gray-900">결제 요약</h3>
                                <div className="space-y-2 border-b border-gray-100 pb-4">
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>상품 금액</span>
                                        <span>{formatPrice(totalAmount)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>배송비</span>
                                        <span className="text-green-600">무료</span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between py-4">
                                    <span className="text-sm font-medium text-gray-900">총 결제 금액</span>
                                    <span className="text-2xl font-extrabold text-blue-600">
                                        {formatPrice(totalAmount)}
                                    </span>
                                </div>
                                <button
                                    type="submit"
                                    form="orderForm"
                                    disabled={processing}
                                    className={`w-full rounded-lg py-3 text-sm font-semibold transition ${
                                        processing
                                            ? 'bg-blue-400 text-white'
                                            : 'bg-blue-600 text-white hover:bg-blue-700'
                                    }`}
                                >
                                    {processing ? '주문 처리 중...' : `${formatPrice(totalAmount)} 결제하기`}
                                </button>
                                <Link
                                    href={route('cart.index')}
                                    className="mt-3 block text-center text-sm text-gray-500 hover:text-gray-700"
                                >
                                    장바구니로 돌아가기
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
