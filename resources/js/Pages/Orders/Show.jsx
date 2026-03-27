import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

function formatPrice(price) {
    return Number(price).toLocaleString('ko-KR') + '원';
}

const statusMap = {
    pending: { label: '주문 접수', color: 'bg-yellow-100 text-yellow-800' },
    processing: { label: '처리 중', color: 'bg-blue-100 text-blue-800' },
    shipped: { label: '배송 중', color: 'bg-purple-100 text-purple-800' },
    delivered: { label: '배송 완료', color: 'bg-green-100 text-green-800' },
};

export default function Show({ order }) {
    const { flash } = usePage().props;
    const status = statusMap[order.status] || statusMap.pending;

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">주문 상세</h2>}
        >
            <Head title={`주문 #${order.id}`} />

            <div className="py-8">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {flash?.success && (
                        <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-center">
                            <svg className="mx-auto mb-2 h-10 w-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <p className="text-lg font-semibold text-green-700">{flash.success}</p>
                        </div>
                    )}

                    {/* 주문 헤더 */}
                    <div className="mb-6 rounded-lg border border-gray-200 bg-white p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">주문 #{order.id}</h3>
                                <p className="text-sm text-gray-500">
                                    {new Date(order.created_at).toLocaleString('ko-KR')}
                                </p>
                            </div>
                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.color}`}>
                                {status.label}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {/* 주문 상품 */}
                        <div className="lg:col-span-2">
                            <div className="rounded-lg border border-gray-200 bg-white p-6">
                                <h3 className="mb-4 text-sm font-semibold text-gray-900">
                                    주문 상품 ({order.order_items.length}종)
                                </h3>
                                <div className="divide-y divide-gray-100">
                                    {order.order_items.map((item) => (
                                        <div key={item.id} className="flex items-center gap-4 py-3">
                                            <img
                                                src={item.product?.image_url || 'https://via.placeholder.com/60x60?text=No'}
                                                alt={item.product_name}
                                                className="h-14 w-14 rounded object-cover"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="truncate text-sm font-medium text-gray-900">
                                                    {item.product_name}
                                                </p>
                                                <p className="text-xs text-gray-400">
                                                    {formatPrice(item.product_price)} × {item.quantity}개
                                                </p>
                                            </div>
                                            <p className="text-sm font-semibold text-gray-900">
                                                {formatPrice(item.product_price * item.quantity)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 flex justify-between border-t border-gray-200 pt-4">
                                    <span className="text-sm font-medium text-gray-900">총 결제 금액</span>
                                    <span className="text-xl font-extrabold text-blue-600">
                                        {formatPrice(order.total_amount)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* 배송 정보 */}
                        <div>
                            <div className="rounded-lg border border-gray-200 bg-white p-6">
                                <h3 className="mb-4 text-sm font-semibold text-gray-900">배송 정보</h3>
                                <dl className="space-y-3">
                                    <div>
                                        <dt className="text-xs text-gray-400">받는 사람</dt>
                                        <dd className="text-sm font-medium text-gray-900">{order.shipping_name}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs text-gray-400">연락처</dt>
                                        <dd className="text-sm font-medium text-gray-900">{order.shipping_phone}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs text-gray-400">배송 주소</dt>
                                        <dd className="text-sm font-medium text-gray-900">{order.shipping_address}</dd>
                                    </div>
                                </dl>
                            </div>

                            <div className="mt-4 space-y-2">
                                <Link
                                    href={route('orders.index')}
                                    className="block w-full rounded-lg border border-gray-300 bg-white py-2.5 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    주문 내역으로
                                </Link>
                                <Link
                                    href={route('products.index')}
                                    className="block text-center text-sm text-gray-500 hover:text-gray-700"
                                >
                                    쇼핑 계속하기
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
