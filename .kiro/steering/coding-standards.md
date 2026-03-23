# 코딩 표준

## TypeScript/React 규칙

- 함수형 컴포넌트 사용
- 클라이언트 컴포넌트는 `'use client'` 지시어 명시
- 경로 별칭 `@/*`로 src 폴더 참조 (예: `@/components/Header`)
- Props 타입은 인라인 또는 별도 interface로 정의

## 스타일링 규칙

- Tailwind CSS 유틸리티 클래스 우선 사용
- 커스텀 CSS 변수: `--background`, `--foreground`
- 테마 색상: `theme-primary`, `theme-secondary`, `theme-accent`
- 반응형 브레이크포인트: `sm`, `md`, `lg`, `xl`

## 컴포넌트 구조

```tsx
'use client' // 필요시

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function ComponentName() {
  // hooks
  // handlers
  // render
  return (...)
}
```

## 파일 명명 규칙

- 컴포넌트: PascalCase (`HeroSection.tsx`)
- 페이지: `page.tsx` (App Router 규칙)
- 데이터: kebab-case (`pallet-products.json`)

## 이미지 처리

- `next/image` 컴포넌트 사용
- 정적 이미지는 `/public/images/` 폴더에 저장
- 제품 이미지: `/public/images/products/{category}/`

## 제품 데이터 추가

JSON 파일에 제품 추가 시 필수 필드:

```json
{
  "model": "모델명",
  "specifications": "규격",
  "image_url": "/images/products/category/image.jpg"
}
```
