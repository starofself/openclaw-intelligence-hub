# OpenClaw Intelligence Hub

AI · 운영사례 · 시장 · 봇 일일보고를 한 곳에서 읽는 개인형 브리핑 허브.
블로그가 아니라 **"계속 읽게 되는 브리핑 대시보드"** 를 목표로 만든 정적 사이트입니다.

## 기술 스택

| Layer         | Choice                                              |
| ------------- | --------------------------------------------------- |
| Framework     | Next.js 15 (App Router)                             |
| Language      | TypeScript                                          |
| Styling       | Tailwind CSS v3.4                                   |
| Content       | 정적 JSON (`/content/*.json`) — Server Component import |
| Validation    | zod (빌드 타임 검증)                                 |
| Font          | Noto Sans KR (via `next/font/google`)               |
| Deployment    | Vercel                                              |

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 <http://localhost:3000> 접속.

## 빌드 검증

```bash
npm run build
npm start
```

콘텐츠 JSON이 스키마에 어긋나면 `npm run build` 단계에서 zod가 빌드를 실패시킵니다.

## 콘텐츠 구조

모든 콘텐츠는 `/content/` 아래 JSON 파일 8개로 관리됩니다. CMS도 DB도 없습니다.

```
/content/
├── home.json           # 사이트 제목, 태그라인, 오늘의 핵심 주제
├── featured.json       # 오늘의 핵심 카드 (3~5개)
├── ai-openclaw.json    # AI / 모델 / 에이전트 카드
├── operations.json     # OpenClaw 운영 사례
├── market.json         # 시장 / 매크로 카드
├── bot-reports.json    # 마스터클로 · 데이터클로 · 인사이트클로 일일보고
├── artifacts.json      # 주요 산출물 (보고서 / 브리핑 / 연구보고)
└── design-log.json     # 디자인 레퍼런스 + 배운 점 + 적용 포인트
```

모든 파일은 `schemaVersion: "1"` 필드를 포함하며, 스키마는 `lib/schemas.ts`에 정의되어 있습니다.

### 새 카드 추가하기

1. 해당 섹션의 JSON 파일을 엽니다 (예: `content/featured.json`).
2. `items` 배열에 새 객체를 추가합니다. 필드는 `lib/schemas.ts`의 zod 정의를 따릅니다.
3. `npm run build` 또는 `npm run dev`로 검증하면 자동으로 반영됩니다.

> 새 카드의 `date` 필드가 가장 최근이면 Hero의 "LAST UPDATED" 표기도 자동 갱신됩니다.

### 새 봇 리포트 추가하기

`content/bot-reports.json`의 `items`에 새 객체 추가:

```json
{
  "id": "rpt-insightclaw-2026-04-15",
  "bot": "인사이트클로",
  "date": "2026-04-15",
  "key_change": "…",
  "key_takeaway": "…",
  "next_action": "…",
  "report_link": "https://…"
}
```

`bot`은 `마스터클로 | 데이터클로 | 인사이트클로` 중 하나여야 합니다 (zod로 강제).

## 프로젝트 구조

```
.
├── app/
│   ├── layout.tsx          # 루트 레이아웃, 메타데이터, 폰트
│   ├── page.tsx            # 홈 — 모든 섹션 조합
│   └── globals.css         # Tailwind + 색상 토큰 + 다크모드
├── components/
│   ├── ui/                 # 재사용 UI 프리미티브
│   │   ├── Card.tsx            # 단일 카드 컴포넌트 (variant 기반)
│   │   ├── CategoryBadge.tsx   # 카테고리별 톤 배지
│   │   └── SectionHeading.tsx  # 섹션 헤더 (eyebrow + title)
│   └── sections/           # 섹션별 컴포넌트
│       ├── Hero.tsx
│       ├── TopNav.tsx
│       ├── FeaturedSection.tsx
│       ├── AIOpenClawSection.tsx
│       ├── OperationsSection.tsx
│       ├── MarketSection.tsx
│       ├── BotReportsSection.tsx
│       ├── ArtifactsSection.tsx
│       └── DesignLogSection.tsx
├── lib/
│   ├── schemas.ts          # zod 스키마 (모든 콘텐츠 파일)
│   ├── types.ts            # z.infer 기반 TS 타입
│   └── content.ts          # 단일 콘텐츠 로더 + latestUpdate 계산
└── content/                # 정적 JSON 콘텐츠 (8 files)
```

## 디자인 원칙

- 미니멀, 가독성 우선, 넓은 여백
- 카드 geometry는 섹션 간 통일 (radius / padding / shadow 동일)
- 섹션 간 배경색을 `bg-background` / `bg-muted/30`으로 교대시켜 리듬 생성
- 카테고리는 색이 아니라 `CategoryBadge`의 톤으로만 구분
- 애니메이션은 hover의 1px translate + 색상 전이만 허용
- 다크모드는 OS `prefers-color-scheme`으로 자동 적용 (JS 토글 없음)

## Vercel 배포

1. GitHub 리포지토리에 push
2. <https://vercel.com/new>에서 리포지토리 import
3. 기본 설정 그대로 Deploy

루트 경로에 `vercel.json`은 필요하지 않습니다 — Next.js 기본 설정으로 정상 빌드됩니다.

## 향후 확장 (out of scope for MVP)

- 동적 콘텐츠 (API 페치)
- CMS / DB 연동
- 개별 카드 상세 페이지
- 다크모드 JS 토글
- 검색 / RSS / Analytics
- 자동화 파이프라인 (봇이 JSON을 직접 작성)

자동화가 붙을 때는 `/content/*.json`만 덮어쓰면 됩니다. 나머지 코드는 건드릴 필요가 없도록 설계되어 있습니다.
