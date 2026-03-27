<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // ─── 테스트 사용자 ───
        User::factory()->create([
            'name' => '테스트 유저',
            'email' => 'test@example.com',
        ]);
        User::factory()->create([
            'name' => '일반 유저',
            'email' => 'user@example.com',
        ]);

        // ─── 카테고리 & 상품 ───
        $categories = [
            ['name' => '전자제품', 'slug' => 'electronics'],
            ['name' => '의류', 'slug' => 'clothing'],
            ['name' => '도서', 'slug' => 'books'],
            ['name' => '식품', 'slug' => 'food'],
            ['name' => '생활용품', 'slug' => 'living'],
        ];

        $productsBySlug = [
            'electronics' => [
                ['name' => '갤럭시 북 노트북', 'description' => '삼성 갤럭시 북4 Pro 14인치, i7 프로세서, 16GB RAM, 512GB SSD', 'price' => 489000, 'stock' => 15],
                ['name' => '애플 에어팟 프로', 'description' => 'Apple AirPods Pro 2세대, 액티브 노이즈 캔슬링, USB-C 충전', 'price' => 329000, 'stock' => 30],
                ['name' => '무선 블루투스 키보드', 'description' => '로지텍 K380 멀티디바이스 블루투스 키보드, 3대 동시 연결', 'price' => 49900, 'stock' => 50],
                ['name' => 'USB-C 멀티 허브', 'description' => '7in1 USB-C 허브, HDMI 4K, USB 3.0, SD카드 리더기', 'price' => 35000, 'stock' => 0],
                ['name' => '27인치 모니터', 'description' => 'LG 27인치 IPS QHD 모니터, sRGB 99%, 피벗 지원', 'price' => 299000, 'stock' => 8],
            ],
            'clothing' => [
                ['name' => '나이키 에어맥스 운동화', 'description' => 'Nike Air Max 270, 편안한 쿠셔닝, 블랙/화이트', 'price' => 159000, 'stock' => 25],
                ['name' => '유니클로 경량 패딩', 'description' => '울트라 라이트 다운 재킷, 휴대용 파우치 포함, 네이비', 'price' => 89900, 'stock' => 40],
                ['name' => '리바이스 청바지 501', 'description' => "Levi's 501 오리지널 핏, 스트레이트 레그, 미디엄 인디고", 'price' => 109000, 'stock' => 20],
                ['name' => '아디다스 트레이닝 셋업', 'description' => 'Adidas Essentials 3-Stripes 트랙수트, 블랙', 'price' => 79000, 'stock' => 0],
            ],
            'books' => [
                ['name' => '클린 코드', 'description' => '로버트 C. 마틴 저, 애자일 소프트웨어 장인 정신, 프로그래밍 필독서', 'price' => 33000, 'stock' => 100],
                ['name' => '리팩터링 2판', 'description' => '마틴 파울러 저, 코드 품질을 높이는 체계적인 리팩터링 기법', 'price' => 35000, 'stock' => 60],
                ['name' => '디자인 패턴의 아름다움', 'description' => '왕정 저, 실무에서 바로 쓰는 23가지 디자인 패턴 완전 정복', 'price' => 30000, 'stock' => 45],
                ['name' => '모던 자바스크립트 Deep Dive', 'description' => '이웅모 저, 자바스크립트의 기본 개념과 동작 원리를 깊이있게 학습', 'price' => 45000, 'stock' => 80],
                ['name' => '혼자 공부하는 머신러닝', 'description' => '박해선 저, 파이썬으로 시작하는 머신러닝+딥러닝 입문서', 'price' => 28000, 'stock' => 35],
            ],
            'food' => [
                ['name' => '제주 감귤 선물세트', 'description' => '제주도 직송 천혜향 3kg, 당도 12Brix 이상 보장', 'price' => 39000, 'stock' => 20],
                ['name' => '한우 등심 세트', 'description' => '1++ 등급 한우 등심 600g, 냉장 직배송, 선물 포장', 'price' => 89000, 'stock' => 10],
                ['name' => '유기농 꿀 세트', 'description' => '지리산 천연 아카시아 꿀 500g x 2병, 유기농 인증', 'price' => 45000, 'stock' => 30],
                ['name' => '프리미엄 견과류 믹스', 'description' => '아몬드, 호두, 캐슈넛, 마카다미아 혼합 1kg', 'price' => 25000, 'stock' => 0],
            ],
            'living' => [
                ['name' => '다이슨 에어랩', 'description' => 'Dyson Airwrap Complete, 6종 스타일링 어태치먼트 포함', 'price' => 499000, 'stock' => 5],
                ['name' => '브리타 정수기 필터', 'description' => 'BRITA MAXTRA+ 필터 6개입, 한 달에 하나씩 교체', 'price' => 29000, 'stock' => 70],
                ['name' => '무선 핸디 청소기', 'description' => '삼성 비스포크 제트, 210W 흡입력, 60분 사용, 올인원 스테이션', 'price' => 389000, 'stock' => 12],
                ['name' => '스탠리 텀블러', 'description' => 'Stanley Adventure Quencher 1.18L, 보온보냉 12시간', 'price' => 45000, 'stock' => 55],
                ['name' => '향초 캔들 세트', 'description' => '라벤더, 바닐라, 유칼립투스 소이 캔들 3종 세트, 40시간 연소', 'price' => 18000, 'stock' => 90],
            ],
        ];

        foreach ($categories as $catData) {
            $category = Category::create([
                'name' => $catData['name'],
                'slug' => $catData['slug'],
            ]);

            foreach ($productsBySlug[$catData['slug']] as $product) {
                Product::create([
                    'category_id' => $category->id,
                    'name' => $product['name'],
                    'description' => $product['description'],
                    'price' => $product['price'],
                    'stock_quantity' => $product['stock'],
                    'image_url' => 'https://via.placeholder.com/300x300?text=' . urlencode($product['name']),
                ]);
            }
        }
    }
}
