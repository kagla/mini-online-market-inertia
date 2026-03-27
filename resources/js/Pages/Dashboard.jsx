import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Dashboard({ recentOrders, cartCount }) {
    const user = usePage().props.auth.user;

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    대시보드
                </h2>
            }
        >
            <Head title="대시보드" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* 환영 메시지 */}
                    <div className="mb-6 overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="text-2xl font-bold text-gray-900">
                                안녕하세요, {user.name}님!
                            </h3>
                            <p className="mt-1 text-gray-500">
                                미니 온라인 마켓에 오신 것을 환영합니다.
                            </p>
                        </div>
                    </div>

                    {/* 링크 카드 */}
                    <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                        <Link
                            href={route('products.index')}
                            className="block rounded-lg bg-white p-6 shadow-sm transition hover:shadow-md"
                        >
                            <div className="text-3xl">🛍️</div>
                            <h4 className="mt-2 text-lg font-semibold text-gray-900">전체 상품 보기</h4>
                            <p className="mt-1 text-sm text-gray-500">다양한 상품을 둘러보세요</p>
                        </Link>
                        <Link
                            href={route('cart.index')}
                            className="block rounded-lg bg-white p-6 shadow-sm transition hover:shadow-md"
                        >
                            <div className="text-3xl">🛒</div>
                            <h4 className="mt-2 text-lg font-semibold text-gray-900">
                                장바구니 보기
                                {cartCount > 0 && (
                                    <span className="ml-2 inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-800">
                                        {cartCount}
                                    </span>
                                )}
                            </h4>
                            <p className="mt-1 text-sm text-gray-500">담아둔 상품을 확인하세요</p>
                        </Link>
                        <Link
                            href={route('orders.index')}
                            className="block rounded-lg bg-white p-6 shadow-sm transition hover:shadow-md"
                        >
                            <div className="text-3xl">📦</div>
                            <h4 className="mt-2 text-lg font-semibold text-gray-900">주문 내역</h4>
                            <p className="mt-1 text-sm text-gray-500">주문 상태를 확인하세요</p>
                        </Link>
                    </div>

                    {/* 최근 주문 요약 */}
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-gray-900">최근 주문</h3>
                            {recentOrders && recentOrders.length > 0 ? (
                                <div className="mt-4 space-y-4">
                                    {recentOrders.map((order) => (
                                        <Link
                                            key={order.id}
                                            href={route('orders.show', order.id)}
                                            className="block rounded-lg border p-4 transition hover:bg-gray-50"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium text-gray-900">
                                                        주문 #{order.id}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {order.order_items
                                                            ? `${order.order_items.length}개 상품`
                                                            : ''}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold text-indigo-600">
                                                        {Number(order.total_amount).toLocaleString('ko-KR')}원
                                                    </p>
                                                    <p className="text-xs text-gray-400">
                                                        {new Date(order.created_at).toLocaleDateString('ko-KR')}
                                                    </p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="mt-4 text-gray-500">아직 주문 내역이 없습니다.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
