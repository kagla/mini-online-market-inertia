# 미니 온라인 마켓

Laravel 13 + Inertia.js + React 19로 구축한 이커머스 웹 애플리케이션입니다.

## 주요 기능

- **상품 관리**: 카테고리별 상품 목록, 가격/정렬 필터링, 페이지네이션
- **장바구니**: 상품 추가/수량 변경/삭제, 재고 초과 방지, 실시간 수량 배지
- **주문**: 배송 정보 입력, DB 트랜잭션(주문 생성+재고 차감+장바구니 비움), 주문 내역
- **인증**: 회원가입/로그인/프로필 관리 (Laravel Breeze)
- **반응형 UI**: Tailwind CSS, 모바일/태블릿/데스크톱 대응

## 기술 스택

| 분류 | 기술 |
|---|---|
| Backend | Laravel 13.x, PHP 8.3+ |
| Frontend | React 19, Inertia.js 2, Tailwind CSS 4, Vite 8 |
| Database | SQLite (개발) |
| 인증 | Laravel Breeze (Inertia + React) |

## 설치 방법

```bash
git clone <repo-url>
cd mini-online-market-inertia

composer install
cp .env.example .env
php artisan key:generate

touch database/database.sqlite
php artisan migrate
php artisan db:seed

npm install --legacy-peer-deps
npm run build

php artisan serve
```

## 테스트 계정

| 이메일 | 비밀번호 | 역할 |
|---|---|---|
| test@example.com | password | 테스트 유저 |
| user@example.com | password | 일반 유저 |

## 시드 데이터

- 카테고리 5개: 전자제품, 의류, 도서, 식품, 생활용품
- 상품 23개 (다양한 가격대, 3개 품절 상품 포함)
- 테스트 사용자 2명

## 프로젝트 구조

```
app/
  Http/Controllers/
    ProductController    # 상품 목록/상세 (필터링, 정렬, 페이지네이션)
    CartController       # 장바구니 CRUD (재고 검증)
    OrderController      # 주문 생성/조회 (DB 트랜잭션)
  Models/
    Category             # 카테고리 (hasMany products)
    Product              # 상품 (스코프: inStock, byCategory, priceRange)
    CartItem             # 장바구니 (subtotal 접근자, unique index)
    Order                # 주문 (status: pending→processing→shipped→delivered)
    OrderItem            # 주문 상품 (주문 시점 스냅샷)

resources/js/
  Pages/
    Welcome.jsx          # 홈페이지 (히어로, 카테고리, 인기상품)
    Dashboard.jsx        # 대시보드 (최근 주문, 바로가기)
    Products/
      Index.jsx          # 상품 목록 (그리드, 필터, 정렬, 페이지네이션)
      Show.jsx           # 상품 상세 (수량 선택, 장바구니 담기)
    Cart/
      Index.jsx          # 장바구니 (수량 변경, 삭제, 주문하기)
    Orders/
      Create.jsx         # 주문 폼 (배송 정보 입력)
      Show.jsx           # 주문 상세 (상품/배송/금액)
      Index.jsx          # 주문 내역
  Components/
    Toast.jsx            # 성공 토스트 메시지
  Layouts/
    AuthenticatedLayout  # 인증된 사용자 레이아웃 (네비게이션, 장바구니 배지)
```

## 주요 URL

| URL | 설명 |
|---|---|
| / | 홈페이지 (비로그인 접근 가능) |
| /products | 상품 목록 (비로그인 접근 가능) |
| /products/{id} | 상품 상세 (비로그인 접근 가능) |
| /cart | 장바구니 (로그인 필요) |
| /orders | 주문 내역 (로그인 필요) |
| /orders/create | 주문하기 (로그인 필요) |

## ERD

```
categories 1──N products 1──N cart_items N──1 users
                    │                        │
                    └──N order_items N──1 orders
```
