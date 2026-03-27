import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

function formatPrice(price) {
    return Number(price).toLocaleString('ko-KR') + '원';
}

function ProductCard({ product }) {
    const { auth } = usePage().props;
    const outOfStock = product.stock_quantity <= 0;
    const [adding, setAdding] = useState(false);

    function addToCart() {
        if (!auth.user) {
            router.visit(route('login'));
            return;
        }
        setAdding(true);
        router.post(route('cart.store'), { product_id: product.id, quantity: 1 }, {
            preserveScroll: true,
            onFinish: () => setAdding(false),
        });
    }

    return (
        <div className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
            <Link href={route('products.show', product.id)} className="block">
                <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                        src={product.image_url || 'https://via.placeholder.com/300x300?text=No+Image'}
                        alt={product.name}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                        loading="lazy"
                    />
                </div>
            </Link>
            <div className="p-4">
                <p className="mb-1 text-xs text-gray-400">{product.category?.name}</p>
                <Link href={route('products.show', product.id)} className="block">
                    <h3 className="truncate text-sm font-semibold text-gray-900 group-hover:text-blue-600">
                        {product.name}
                    </h3>
                </Link>
                <p className="mt-2 text-lg font-bold text-gray-900">{formatPrice(product.price)}</p>
                <div className="mt-3 flex items-center justify-between">
                    {outOfStock ? (
                        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
                            품절
                        </span>
                    ) : (
                        <span className="text-xs text-gray-400">재고 {product.stock_quantity}개</span>
                    )}
                    <button
                        onClick={addToCart}
                        disabled={outOfStock || adding}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                            outOfStock
                                ? 'cursor-not-allowed bg-gray-100 text-gray-400'
                                : adding
                                  ? 'bg-blue-400 text-white'
                                  : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                    >
                        {outOfStock ? '품절' : adding ? '담는 중...' : '장바구니 담기'}
                    </button>
                </div>
            </div>
        </div>
    );
}

function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    return (
        <nav className="mt-8 flex justify-center">
            <div className="flex items-center gap-1">
                {links.map((link, i) => (
                    <Link
                        key={i}
                        href={link.url || '#'}
                        className={`rounded-md px-3 py-2 text-sm ${
                            link.active
                                ? 'bg-blue-600 text-white'
                                : link.url
                                  ? 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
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

export default function Index({ products, categories, filters }) {
    const { auth } = usePage().props;
    const [categoryId, setCategoryId] = useState(filters.category_id || '');
    const [minPrice, setMinPrice] = useState(filters.min_price || '');
    const [maxPrice, setMaxPrice] = useState(filters.max_price || '');
    const [sort, setSort] = useState(filters.sort || 'latest');

    function applyFilters(overrides = {}) {
        const params = {
            category_id: categoryId,
            min_price: minPrice,
            max_price: maxPrice,
            sort,
            ...overrides,
        };

        // 빈 값 제거
        Object.keys(params).forEach((k) => {
            if (!params[k] || params[k] === '' || params[k] === 'latest') delete params[k];
        });

        router.get(route('products.index'), params, { preserveState: true });
    }

    function handleCategoryClick(id) {
        const newId = categoryId === String(id) ? '' : String(id);
        setCategoryId(newId);
        applyFilters({ category_id: newId });
    }

    function handleSortChange(e) {
        setSort(e.target.value);
        applyFilters({ sort: e.target.value });
    }

    function handlePriceFilter(e) {
        e.preventDefault();
        applyFilters();
    }

    function clearFilters() {
        setCategoryId('');
        setMinPrice('');
        setMaxPrice('');
        setSort('latest');
        router.get(route('products.index'));
    }

    const Layout = auth.user ? AuthenticatedLayout : ({ children }) => (
        <div className="min-h-screen bg-gray-100">
            <nav className="border-b border-gray-100 bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="text-lg font-bold text-gray-800">
                        미니 마켓
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link href={route('products.index')} className="text-sm font-medium text-gray-600 hover:text-gray-900">
                            상품 목록
                        </Link>
                        <Link href={route('login')} className="text-sm font-medium text-gray-600 hover:text-gray-900">
                            로그인
                        </Link>
                        <Link href={route('register')} className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                            회원가입
                        </Link>
                    </div>
                </div>
            </nav>
            {children}
        </div>
    );

    const hasFilters = categoryId || minPrice || maxPrice || sort !== 'latest';

    return (
        <Layout header={<h2 className="text-xl font-semibold leading-tight text-gray-800">상품 목록</h2>}>
            <Head title="상품 목록" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="lg:flex lg:gap-8">
                        {/* 사이드바 필터 */}
                        <aside className="mb-6 w-full shrink-0 lg:mb-0 lg:w-64">
                            <div className="rounded-lg border border-gray-200 bg-white p-5">
                                <div className="mb-5">
                                    <h3 className="mb-3 text-sm font-semibold text-gray-900">카테고리</h3>
                                    <div className="space-y-1">
                                        <button
                                            onClick={() => handleCategoryClick('')}
                                            className={`block w-full rounded-md px-3 py-2 text-left text-sm transition ${
                                                !categoryId ? 'bg-blue-50 font-medium text-blue-700' : 'text-gray-600 hover:bg-gray-50'
                                            }`}
                                        >
                                            전체
                                        </button>
                                        {categories.map((cat) => (
                                            <button
                                                key={cat.id}
                                                onClick={() => handleCategoryClick(cat.id)}
                                                className={`block w-full rounded-md px-3 py-2 text-left text-sm transition ${
                                                    categoryId === String(cat.id)
                                                        ? 'bg-blue-50 font-medium text-blue-700'
                                                        : 'text-gray-600 hover:bg-gray-50'
                                                }`}
                                            >
                                                {cat.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <form onSubmit={handlePriceFilter}>
                                    <h3 className="mb-3 text-sm font-semibold text-gray-900">가격 범위</h3>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            placeholder="최소"
                                            value={minPrice}
                                            onChange={(e) => setMinPrice(e.target.value)}
                                            className="w-full rounded-md border-gray-300 text-sm"
                                        />
                                        <span className="text-gray-400">~</span>
                                        <input
                                            type="number"
                                            placeholder="최대"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(e.target.value)}
                                            className="w-full rounded-md border-gray-300 text-sm"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="mt-2 w-full rounded-md bg-gray-800 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-700"
                                    >
                                        적용
                                    </button>
                                </form>

                                {hasFilters && (
                                    <button
                                        onClick={clearFilters}
                                        className="mt-4 w-full text-center text-xs text-gray-400 underline hover:text-gray-600"
                                    >
                                        필터 초기화
                                    </button>
                                )}
                            </div>
                        </aside>

                        {/* 상품 그리드 */}
                        <div className="flex-1">
                            <div className="mb-4 flex items-center justify-between">
                                <p className="text-sm text-gray-500">
                                    총 <span className="font-semibold text-gray-900">{products.total}</span>개 상품
                                </p>
                                <select
                                    value={sort}
                                    onChange={handleSortChange}
                                    className="rounded-md border-gray-300 text-sm"
                                >
                                    <option value="latest">최신순</option>
                                    <option value="price_asc">낮은 가격순</option>
                                    <option value="price_desc">높은 가격순</option>
                                </select>
                            </div>

                            {products.data.length === 0 ? (
                                <div className="rounded-lg border border-gray-200 bg-white py-20 text-center">
                                    <p className="text-gray-400">조건에 맞는 상품이 없습니다.</p>
                                    <button
                                        onClick={clearFilters}
                                        className="mt-3 text-sm text-blue-600 underline"
                                    >
                                        필터 초기화
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {products.data.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            )}

                            <Pagination links={products.links} />
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
