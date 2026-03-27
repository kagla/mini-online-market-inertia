import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const formatPrice = (price) => Number(price).toLocaleString('ko-KR') + '원';

function GuestNav({ canLogin, canRegister }) {
    return (
        <nav className="bg-white shadow">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="text-xl font-bold text-indigo-600">
                        미니마켓
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('products.index')}
                            className="text-gray-600 hover:text-gray-900"
                        >
                            상품 목록
                        </Link>
                        {canLogin && (
                            <Link
                                href={route('login')}
                                className="text-gray-600 hover:text-gray-900"
                            >
                                로그인
                            </Link>
                        )}
                        {canRegister && (
                            <Link
                                href={route('register')}
                                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                            >
                                회원가입
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

function ProductCard({ product }) {
    return (
        <Link
            href={route('products.show', product.id)}
            className="group block overflow-hidden rounded-lg bg-white shadow transition hover:shadow-lg"
        >
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                {product.image ? (
                    <img
                        src={`/storage/${product.image}`}
                        alt={product.name}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-gray-400">
                        이미지 없음
                    </div>
                )}
                {product.stock <= 0 && (
                    <span className="absolute left-2 top-2 rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
                        품절
                    </span>
                )}
            </div>
            <div className="p-4">
                <h3 className="text-sm font-medium text-gray-900 group-hover:text-indigo-600">
                    {product.name}
                </h3>
                {product.category && (
                    <p className="mt-1 text-xs text-gray-500">{product.category.name}</p>
                )}
                <p className="mt-2 text-lg font-bold text-indigo-600">
                    {formatPrice(product.price)}
                </p>
            </div>
        </Link>
    );
}

function PageContent({ canLogin, canRegister, featuredProducts, categories }) {
    return (
        <>
            {/* 히어로 섹션 */}
            <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20 text-white">
                <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-extrabold sm:text-5xl">
                        미니 온라인 마켓에 오신 것을 환영합니다
                    </h1>
                    <p className="mt-4 text-lg text-indigo-100 sm:text-xl">
                        다양한 상품을 합리적인 가격에 만나보세요
                    </p>
                    <Link
                        href={route('products.index')}
                        className="mt-8 inline-block rounded-lg bg-white px-8 py-3 text-lg font-semibold text-indigo-600 shadow transition hover:bg-gray-100"
                    >
                        전체 상품 보기
                    </Link>
                </div>
            </section>

            {/* 카테고리 바로가기 */}
            {categories && categories.length > 0 && (
                <section className="bg-gray-50 py-8">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h2 className="mb-4 text-lg font-semibold text-gray-900">카테고리</h2>
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {categories.map((category) => (
                                <Link
                                    key={category.id}
                                    href={route('products.index', { category_id: category.id })}
                                    className="flex-shrink-0 rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-700 transition hover:border-indigo-500 hover:text-indigo-600"
                                >
                                    {category.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 인기 상품 섹션 */}
            <section className="py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-900">신상품</h2>
                        <Link
                            href={route('products.index')}
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                        >
                            전체 상품 보기 &rarr;
                        </Link>
                    </div>
                    {featuredProducts && featuredProducts.length > 0 ? (
                        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {featuredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <p className="mt-6 text-gray-500">등록된 상품이 없습니다.</p>
                    )}
                </div>
            </section>

            {/* 푸터 */}
            <footer className="border-t bg-gray-50 py-8">
                <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
                    미니 온라인 마켓 &copy; 2026
                </div>
            </footer>
        </>
    );
}

export default function Welcome({ canLogin, canRegister, featuredProducts, categories }) {
    const { auth } = usePage().props;
    const isLoggedIn = auth && auth.user;

    if (isLoggedIn) {
        return (
            <AuthenticatedLayout>
                <Head title="홈" />
                <PageContent
                    canLogin={canLogin}
                    canRegister={canRegister}
                    featuredProducts={featuredProducts}
                    categories={categories}
                />
            </AuthenticatedLayout>
        );
    }

    return (
        <>
            <Head title="홈" />
            <GuestNav canLogin={canLogin} canRegister={canRegister} />
            <PageContent
                canLogin={canLogin}
                canRegister={canRegister}
                featuredProducts={featuredProducts}
                categories={categories}
            />
        </>
    );
}
