# NPC Global 프로젝트 개요

## 프로젝트 정보

- **회사명**: 엔피씨글로벌(주)
- **도메인**: https://npcglobal.co.kr
- **사업 분야**: 물류환경 솔루션 (플라스틱 팰릿, 컨테이너, 사무용품, 청소용품, 포장재료)

## 기술 스택

- **프레임워크**: Next.js 15 (App Router, Turbopack)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS 3.4
- **UI 라이브러리**:
  - FontAwesome (아이콘)
  - Swiper (슬라이더)
- **배포**: Firebase Hosting (Static Export)
- **폰트**: Inter (Google Fonts)

## 프로젝트 구조

```
src/
├── app/                    # Next.js App Router 페이지
│   ├── layout.tsx          # 루트 레이아웃 (Header, Footer 포함)
│   ├── page.tsx            # 홈페이지
│   ├── about/              # 회사소개 페이지
│   ├── business/           # 사업내용 페이지
│   └── products/           # 제품 카테고리별 페이지
│       ├── pallet/
│       ├── container/
│       ├── chair-table/
│       ├── clean-system/
│       ├── reverse-tap/
│       ├── corrugated-sheet/
│       ├── vacuum-forming/
│       └── packing-materials/
├── components/             # 재사용 컴포넌트
├── data/                   # 제품 데이터 (JSON)
└── lib/                    # 유틸리티 (Firebase 설정)
```

## 주요 컴포넌트

- `Header.tsx` - 반응형 네비게이션 (스크롤 시 배경 변경)
- `Footer.tsx` - 푸터
- `HeroSection.tsx` - 메인 히어로 섹션
- `ProductSlider.tsx` - Swiper 기반 제품 슬라이더
- `ContactSection.tsx` - 문의 섹션
- `ScrollToTopButton.tsx` - 스크롤 탑 버튼

## 제품 데이터 구조

제품 데이터는 `src/data/` 폴더에 JSON 파일로 관리:

- `pallet-products.json` - 파렛트 제품
- `container-products.json` - 컨테이너 제품
- `chair-table.json` - 의자/테이블
- `clean-system.json` - 청소용품
- `corrugated-plastic.json` - 단프라
- `vacuum-forming.json` - 진공성형
- `packing.json` - 포장용품

## 빌드 & 배포

```bash
npm run dev      # 개발 서버 (포트 3300)
npm run build    # 정적 빌드 (out/ 폴더)
npm run lint     # ESLint 검사
```

Firebase 배포:

```bash
firebase deploy --only hosting
```

## 주의사항

- Static Export 모드 (`output: 'export'`)로 설정되어 있어 서버 사이드 기능 사용 불가
- 이미지 최적화 비활성화 (`images.unoptimized: true`)
- 모든 경로에 trailing slash 적용
