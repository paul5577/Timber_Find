# 🌲 TimberFind - 앱 상세 설명 및 고객 활용 가이드 (Overview & User Manual)

---

## 1. 프로젝트 개요 (Overview)

**TimberFind**는 구글 맵(Google Maps)이나 일반 검색엔진이 제공하지 못하는 **지역 장작 공급업체의 세부 정밀 정보(Nuanced Local Details)**를 제공하는 **모바일 퍼스트 위치 기반 장작 디렉토리 웹 앱**입니다.

### 🎯 기존 시장의 정보 병목 및 해결 과제
- **구글 맵의 한계**: 구글 지도에서는 업체 위치와 전화번호만 나올 뿐, 해당 장작이 **잘 말라 쪼개지는 건조 장작(Seasoned Wood)**인지, **캠핑장용 묶음(Bundles)**을 파는지, **집 앞까지 배달(Delivery)**이 되는지, **주말에 영업**하는지를 전혀 확인할 수 없었습니다.
- **TimberFind의 해결책**: 
  - 건조 상태(is_seasoned), 나무 종류(Oak vs Pine), 배달/직수령 여부, 캠핑용 묶음/대량 코드(Cord) 판매 여부, 주말 영업 여부를 한눈에 비교할 수 있는 미세 필터 시스템 제공.
  - 80% 이상이 모바일로 접속하는 캠퍼 및 난방 사용자를 위한 1-Click 위치 탐색 및 바로 전화 연결(`tel:`), 구글 맵 길찾기 버튼 제공.

---

## 2. 핵심 기능 및 특징 (Key Features)

| 기능 (Feature) | 상세 설명 (Details) |
| :--- | :--- |
| **내 주변 장작 찾기 (Geolocation)** | GPS 클릭 한 번으로 현재 위치와 가장 가까운 장작 공급업체 및 거리를 탐색 |
| **대화형 실시간 필터 (Nuanced Filter)** | 페이지 새로고침 없이 **건조 장작, 배달 가능, 캠핑용 묶음, 주말 영업** 4가지 조건을 즉시 토글 |
| **엄지 친화적 액션 버튼 (Thumb-Friendly)** | 모바일 화면 하단에서 바로 전화 걸기(`tel:`) 및 구글 맵 길찾기(GPS 좌표) 즉시 실행 |
| **도시별 동적 SEO (Programmatic SEO)** | 모든 주(State) 및 도시(City)별 자동 메타 태그, GEO 위치 태그, OpenGraph 소셜 썸네일 적용으로 검색 노출 극대화 |
| **가격 & 리뷰 가이드** | 가격 수준(`$`, `$$`, `$$$`) 및 평점/리뷰 수 제공으로 합리적 선택 지원 |

---

## 3. 타겟 고객 및 시나리오별 활용 방법 (How Customers Use TimberFind)

### 🏕️ 시나리오 A: 주말 캠핑/차박을 떠나는 캠퍼 (Campers & Outdoor Enthusiasts)
1. **문제 상황**: 캠핑장 매점에서 파는 장작은 비싸고 습기를 머금어 연기만 많이 남.
2. **TimberFind 활용법**:
   - 캠핑장 이동 중 모바일로 TimberFind 접속.
   - **`Open Weekends(주말 영업)`** + **`Campfire Bundles(캠핑용 묶음)`** + **`Dry/Seasoned(건조 장작)`** 토글 활성화.
   - 국도 변 가까운 장작 농원 발견 -> **`Call Now`** 버튼 클릭하여 수량 확인 후 **`Directions`** 버튼 눌러 이동.

### 🏡 시나리오 B: 주택 벽난로 난방 사용자 (Homeowners with Fireplaces/Stoves)
1. **문제 상황**: 겨울철 집 난방용으로 1코드(Cord) 이상의 대량 참나무 장작 배달이 필요함.
2. **TimberFind 활용법**:
   - 거주 도시 검색 (예: Redding, CA 또는 Bend, OR).
   - **`Offers Delivery(배달 가능)`** + **`Premium Oak(참나무)`** 필터 적용.
   - 가격대(`$$`)와 리뷰 평점을 비교한 뒤, 업체에 전화하여 배달 일정 및 견적 협의.

---

## 4. 데이터베이스 및 기술 아키텍처 (Tech Stack)

- **Frontend / Framework**: Next.js 14 App Router, TypeScript
- **Styling**: Vanilla CSS, Tailwind CSS (Dark Mode & Mobile-First Design)
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel (CI/CD 연동 완료)
- **Search Engine Optimization**: GEO Meta Tags, OpenGraph, Schema.org Structured Data
