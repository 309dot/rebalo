# Vercel 배포 가이드

## 디렉터리/빌드 (모노레포: web/)
- Root Directory: 대시보드에서 `web`으로 설정 (필수)
- Framework: Next.js
- vercel.json (이미 포함):
  ```json
  {
    "version": 2,
    "builds": [{ "src": "web/next.config.ts", "use": "@vercel/next" }],
    "routes": [{ "src": "/(.*)", "dest": "/web/$1" }]
  }
  ```
- Install/Build는 빌더가 `web`에서 자동 실행

## 환경 변수 (Vercel Settings > Environment Variables)
- 클라이언트: `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`
- 서버: `ALPHAVANTAGE_API_KEY`, `SENDGRID_API_KEY`, `FCM_SERVER_KEY`
- 선택: `PRICE_CACHE_TTL_SECONDS`, `FX_CACHE_TTL_SECONDS`

## Firebase
- 규칙 배포: `cd web && firebase use invest-reblo && firebase deploy --only firestore:rules`
- 인덱스 필요 시 `web/firestore.indexes.json` 작성 후 `firebase deploy --only firestore:indexes`
- Google 로그인 활성화(콘솔)

## 검증 체크리스트
- `npm run lint`
- `npm run test:e2e` (사전 `npx playwright install --with-deps`)
- 로그인 → 포트폴리오 저장/불러오기 → 리밸런싱 액션 저장
- 가격/환율 API 실키 동작 확인
- 리포트(PDF/이메일), 푸시 알림(SendGrid/FCM) 실키 동작 확인

## 배포 절차
1) Vercel 프로젝트에 GitHub repo 연결, Root Directory `web` 설정.
2) Env 설정 후 Preview 배포 확인.
3) 문제 없으면 Production 배포(Promote).

## 주의
- 실키는 레포에 절대 커밋 금지.
- SendGrid 발신자 승인 필요, Alpha Vantage 쿼터 모니터링.

