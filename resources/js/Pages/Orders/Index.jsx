import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

function formatPrice(price) {
    return Number(price).toLocaleString('ko-KR') + '원';
}

const statusMap = {
    pending: { label: '주문 접수', color: 'bg-yellow-100 text-yellow-800' },
    processing: { label: '처리 중', color: 'bg-blue-100 text-blue-800' },
    shipped: { label: '배송 중', color: 'bg-purple-100 text-purple-800' },
    delivered: { label: '배송 완료', color: 'bg-green-100 text-green-800' },
};

function OrderCard({ order }) {
    const status = statusMap[order.status] || statusMap.pending;
    const items = order.order_items || [];
    const firstItem = items[0];
    const restCount = items.length - 1;

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-5 transition hover:shadow-md">
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <h3 className="text-sm font-bold text-gray-900">주문 #{order.id}</h3>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.color}`}>
                            {status.label}
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-gray-400">
                        {new Date(order.created_at).toLocaleString('ko-KR')}
                    </p>
                </div>
                <p className="text-lg font-bold text-gray-900">{formatPrice(order.total_amount)}</p>
            </div>

            <div className="mt-3 border-t border-gray-100 pt-3">
                <p className="text-sm text-gray-600">
                    {firstItem?.product_name}
                    {restCount > 0 && <span className="text-gray-400"> 외 {restCount}개</span>}
                </p>
            </div>

            <div className="mt-3 flex justify-end">
                <Link
                    href={route('orders.show', order.id)}
                    className="rounded-md bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
                >
                    상세보기
                </Link>
            </div>
        </div>
    );
}

function Pagination({ links }) {
    if (!links || links.length <= 3) return null;
    return (
        <nav className="mt-6 flex justify-center">
            <div className="flex items-center gap-1">
                {links.map((link, i) => (
                    <Link
                        key={i}
                        href={link.url || '#'}
                        className={`rounded-md px-3 py-2 text-sm ${
                            link.active
                                ? 'bg-blue-600 text-white'
                                : link.url
                                  ? 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                  : 'cursor-not-allowed text-gray-300'
                        }`}
                        preserveScroll
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ))}
            </div>
        </nav>
    );
}

export default function Index({ orders }) {
    const isEmpty = orders.data.length === 0;

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">주문 내역</h2>}
        >
            <Head title="주문 내역" />

            <div className="py-8">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {isEmpty ? (
                        <div className="rounded-lg border border-gray-200 bg-white py-20 text-center">
                            <svg className="mx-auto mb-4 h-16 w-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <p className="mb-4 text-lg text-gray-500">주문 내역이 없습니다</p>
                            <Link
                                href={route('products.index')}
                                className="inline-block rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                            >
                                쇼핑하러 가기
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4">
                                {orders.data.map((order) => (
                                    <OrderCard key={order.id} order={order} />
                                ))}
                            </div>
                            <Pagination links={orders.links} />
                        </>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
