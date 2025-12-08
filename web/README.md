# Rebalo Web (MVP)

Next.js 14 + TypeScript + Tailwind + React Query + Firebase 클라이언트.

## 개발 실행
```bash
cd web
npm install
npm run dev
```

## 환경 변수 (.env.local, 커밋 금지)
클라이언트
```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=invest-reblo.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=invest-reblo
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=invest-reblo.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```
서버
```
ALPHAVANTAGE_API_KEY=...
SENDGRID_API_KEY=...
FCM_SERVER_KEY=...
PRICE_CACHE_TTL_SECONDS=60
FX_CACHE_TTL_SECONDS=60
```

## Firebase
- 콘솔에서 Google 로그인 활성화.
- 규칙 배포: `cd web && firebase deploy --only firestore:rules`
- 인덱스 필요 시 `web/firestore.indexes.json`에 추가 후 `firebase deploy --only firestore:indexes`

## 주요 스크립트
- `npm run dev` : 로컬 개발
- `npm run lint` : ESLint
- `npm run test:e2e` : Playwright E2E (사전 `npx playwright install --with-deps`)

## 기능 플로우
- `/portfolio`: Google 로그인 후 포트폴리오/목표 비중 저장/불러오기, CSV 업로드, 밴드 설정
- `/rebalance`: 저장된 포트폴리오로 리밸런싱 계산, 액션 기록 저장
- `/reports`: 리포트/알림 시나리오(PDF/이메일/푸시 스텁)

## CI (GitHub Actions)
- 워크플로: `.github/workflows/ci.yml`
- 필요 Secrets 예시: `ALPHAVANTAGE_API_KEY`, `SENDGRID_API_KEY`, `FCM_SERVER_KEY`, (선택) `NEXT_PUBLIC_FIREBASE_*`

## Vercel 배포 메모
- Root Directory: `web`
- Framework: Next.js (자동 감지)
- Install: `npm install`
- Build: `npm run build`
- Output: 기본(자동) 사용

