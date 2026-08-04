# 🗺️ 미국 50개 주 + DC 전체 데이터 수집 및 자동 입력 가이드 (Nationwide Data Ingestion Guide)

---

## 1. 개요 (Overview)

현재 TimberFind에는 4개 주(California, Oregon, Washington, Colorado)의 샘플 데이터가 탑재되어 있습니다. 
미국 전역 **50개 주 + Washington D.C. (총 51개 주/특별구)** 및 주요 도시별 장작 공급업체 데이터를 체계적으로 수집하고 Supabase 데이터베이스에 대량 입력(Bulk Ingestion)하는 **자동화 파이프라인 및 가이드**입니다.

---

## 2. 전체 수집 파이프라인 구조 (Data Pipeline Architecture)

```
[1단계: 미국 51개 주 & 주요 도시 시드(Seed) 생성]
 └─ US Census Bureau / SimpleMaps DB 기반 (51개 주 + 500개 도시 SQL)
                          │
                          ▼
[2단계: 자동 데이터 수집 (Data Collection)]
 ├─ A. Google Places API (New) (위도, 경도, 영업시간, 전화번호, 리뷰)
 ├─ B. Yelp Fusion API (지역 세부 속성 추출)
 └─ C. Python Web Scraper (구글 맵/웹사이트 장작 키워드 파싱)
                          │
                          ▼
[3단계: AI (LLM) 비구조화 리뷰/설문 데이터 정제]
 └─ GPT-4o / Gemini API를 통한 Boolean 속성 자동 분류:
    - 건조 장작 여부 (is_seasoned)
    - 참나무/소나무 여부 (wood_type_oak / wood_type_pine)
    - 배달 가능 여부 (offers_delivery)
    - 주말 영업 여부 (is_open_weekends)
                          │
                          ▼
[4단계: Supabase Bulk Upsert (대량 DB 입력)]
 └─ Supabase Client / Python script를 통한 51개 주 DB 입력 및 Vercel 반영
```

---

## 3. 1단계: 미국 51개 주 전체 SQL 시드 데이터 (SQL Migration)

Supabase SQL Editor에서 바로 실행하여 미국 50개 주 + DC를 즉시 생성할 수 있는 SQL 스크립트입니다.

```sql
-- 1. states 테이블에 51개 주/특별구 대량 삽입 (Bulk Insert)
INSERT INTO states (name, code, slug) VALUES
  ('Alabama', 'AL', 'alabama'),
  ('Alaska', 'AK', 'alaska'),
  ('Arizona', 'AZ', 'arizona'),
  ('Arkansas', 'AR', 'arkansas'),
  ('California', 'CA', 'california'),
  ('Colorado', 'CO', 'colorado'),
  ('Connecticut', 'CT', 'connecticut'),
  ('Delaware', 'DE', 'delaware'),
  ('District of Columbia', 'DC', 'district-of-columbia'),
  ('Florida', 'FL', 'florida'),
  ('Georgia', 'GA', 'georgia'),
  ('Hawaii', 'HI', 'hawaii'),
  ('Idaho', 'ID', 'idaho'),
  ('Illinois', 'IL', 'illinois'),
  ('Indiana', 'IN', 'indiana'),
  ('Iowa', 'IA', 'iowa'),
  ('Kansas', 'KS', 'kansas'),
  ('Kentucky', 'KY', 'kentucky'),
  ('Louisiana', 'LA', 'louisiana'),
  ('Maine', 'ME', 'maine'),
  ('Maryland', 'MD', 'maryland'),
  ('Massachusetts', 'MA', 'massachusetts'),
  ('Michigan', 'MI', 'michigan'),
  ('Minnesota', 'MN', 'minnesota'),
  ('Mississippi', 'MS', 'mississippi'),
  ('Missouri', 'MO', 'missouri'),
  ('Montana', 'MT', 'montana'),
  ('Nebraska', 'NE', 'nebraska'),
  ('Nevada', 'NV', 'nevada'),
  ('New Hampshire', 'NH', 'new-hampshire'),
  ('New Jersey', 'NJ', 'new-jersey'),
  ('New Mexico', 'NM', 'new-mexico'),
  ('New York', 'NY', 'new-york'),
  ('North Carolina', 'NC', 'north-carolina'),
  ('North Dakota', 'ND', 'north-dakota'),
  ('Ohio', 'OH', 'ohio'),
  ('Oklahoma', 'OK', 'oklahoma'),
  ('Oregon', 'OR', 'oregon'),
  ('Pennsylvania', 'PA', 'pennsylvania'),
  ('Rhode Island', 'RI', 'rhode-island'),
  ('South Carolina', 'SC', 'south-carolina'),
  ('South Dakota', 'SD', 'south-dakota'),
  ('Tennessee', 'TN', 'tennessee'),
  ('Texas', 'TX', 'texas'),
  ('Utah', 'UT', 'utah'),
  ('Vermont', 'VT', 'vermont'),
  ('Virginia', 'VA', 'virginia'),
  ('Washington', 'WA', 'washington'),
  ('West Virginia', 'WV', 'west-virginia'),
  ('Wisconsin', 'WI', 'wisconsin'),
  ('Wyoming', 'WY', 'wyoming')
ON CONFLICT (slug) DO NOTHING;
```

---

## 4. 2단계: 자동 데이터 수집 (Data Collection Methods)

### 🛰️ 방법 A: Google Places API (Text Search & Details)
가장 빠르고 정확하게 실제 미국 전역의 장작 농가 및 공급 업체를 수집하는 방법입니다.

- **검색 키워드 쿼리**:
  - `firewood supplier in [City], [State]`
  - `seasoned firewood delivery in [State]`
  - `firewood yard in [ZIP Code]`
- **수집 파라미터**:
  - `place_id`, `name`, `formatted_address`, `international_phone_number`, `website`, `geometry.location.lat`, `geometry.location.lng`, `rating`, `user_ratings_total`, `opening_hours.weekday_text`, `reviews`

### 🐍 방법 B: Python 수집 스크립트 예시 (Google Places API 연동)

```python
import requests
import json

GOOGLE_API_KEY = "YOUR_GOOGLE_MAPS_API_KEY"

def search_firewood_suppliers(city_name, state_code):
    query = f"firewood supplier in {city_name}, {state_code}"
    url = f"https://maps.googleapis.com/maps/api/place/textsearch/json?query={query}&key={GOOGLE_API_KEY}"
    
    response = requests.get(url).json()
    suppliers = []
    
    for place in response.get('results', []):
        supplier = {
            "name": place.get('name'),
            "address": place.get('formatted_address'),
            "latitude": place['geometry']['location']['lat'],
            "longitude": place['geometry']['location']['lng'],
            "rating": place.get('rating', 4.5),
            "review_count": place.get('user_ratings_total', 10),
            "place_id": place.get('place_id')
        }
        suppliers.append(supplier)
        
    return suppliers

# 예시 실행
suppliers = search_firewood_suppliers("Houston", "TX")
print(f"Found {len(suppliers)} suppliers in Houston, TX")
```

---

## 5. 3단계: AI (LLM) 기반 비구조화 리뷰 데이터를 미세 속성(Boolean)으로 자동 분류

구글 리뷰 text 및 업체 웹사이트 텍스트를 LLM(Gemini / GPT-4o)에 전달하여 TimberFind의 핵심 미세 조건(Boolean)으로 변환합니다.

```python
import openai

def classify_firewood_supplier_with_ai(review_texts, raw_description):
    prompt = f"""
    Analyze the following customer reviews and business description for a firewood supplier.
    Return a JSON object with boolean flags:
    - wood_type_oak: true if they sell oak/hardwood
    - wood_type_pine: true if they sell pine/softwood
    - is_seasoned: true if reviews mention dry, seasoned, kiln-dried wood
    - sell_bundles: true if they sell small bundles/bags for camping
    - sell_cords: true if they sell full cords/half cords
    - offers_delivery: true if they deliver to customer home/driveway
    - is_open_weekends: true if open Saturday or Sunday

    Reviews & Info:
    {review_texts}
    {raw_description}
    """
    
    response = openai.ChatCompletion.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        response_format={"type": "json_object"}
    )
    
    return json.loads(response.choices[0].message.content)
```

---

## 6. 4단계: Supabase 대량 입력을 위한 Python 스크립트 (Bulk Upsert)

```python
from supabase import create_client, Client

SUPABASE_URL = "https://qyfmhqdmjbixkoescioe.supabase.co"
SUPABASE_KEY = "YOUR_SUPABASE_SERVICE_ROLE_KEY"

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

def bulk_insert_suppliers(suppliers_data):
    """
    suppliers_data는 city_id, name, address, phone, latitude, longitude,
    is_seasoned, offers_delivery 등 모든 속성이 포함된 리스트
    """
    data, count = supabase.table('suppliers').upsert(suppliers_data).execute()
    print(f"Successfully upserted {len(suppliers_data)} suppliers into Supabase!")
```

---

## 7. 5단계: 무료 공급자 셀프 등록 유저 폼 (Crowdsourcing)

자동 수집 외에도, 웹 앱 내 **"Claim Listing / Submit Supplier (업체 등록하기)"** 폼을 제공하여 장작 공급농가 사장님이 직접 자신의 업체 정보 및 건조 상태를 등록하도록 유도합니다.
- 등록 폼 URL: `/submit-supplier`
- 제출 시 Supabase `suppliers` 테이블에 승인 대기 상태(`is_verified = false`)로 자동 등록 후 관리자 승인 처리.
