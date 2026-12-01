# NutriPick

CONNECT 동아리 토이프로젝트를 위한 React + Vite 웹 스타터입니다. TypeScript와 Tailwind CSS를 사용합니다.

## 시작하기

```bash
npm install
npm run dev
```

터미널에 표시된 주소(기본값은 `http://localhost:5173`)를 브라우저에서 여세요.

## 폴더 구조

```text
public/
└── brand/                  # 원본 NutriPick 로고 SVG 3종
src/
├── main.tsx                # 브라우저 시작점
├── App.tsx                 # 앱의 최상위 컴포넌트
├── index.css               # Tailwind CSS와 전역 스타일
├── components/
│   ├── brand/              # 로고 등 브랜드 UI
│   ├── layout/             # 헤더, 푸터 등 공통 레이아웃
│   └── ui/                 # 재사용 가능한 작은 UI
├── features/
│   └── starter/            # 시작 화면 기능
├── hooks/                  # 여러 기능에서 쓰는 React 훅
├── lib/                    # 공용 유틸리티와 설정
└── types/                  # 공유 TypeScript 타입
```

기능이 커지면 `features/<기능명>/` 아래에 그 기능의 컴포넌트, 훅, 타입, API 코드를 함께 둘 수 있습니다. 여러 화면에서 재사용하는 코드는 `components/`, `hooks/`, `lib/`, `types/`에 둡니다.

## 로고 사용

- `public/brand/nutripick-logo-full.svg`: 심볼과 워드마크
- `public/brand/nutripick-logo-icon.svg`: 심볼
- `public/brand/nutripick-logo-text.svg`: 워드마크

화면에서는 `@/components/brand/brand-logo`의 `BrandLogo`에 `variant="full" | "icon" | "text"`를 지정해 사용합니다.
