# 내차 유지보수 AI 대시보드 앱

차량 정비 일정, 유지비, 최근 정비 기록, AI 점검 제안을 한 화면에서 관리하는 정적 웹앱입니다.

## 실행

`index.html` 파일을 브라우저로 열면 바로 실행됩니다.

앱처럼 테스트하려면 PowerShell에서 아래 명령을 실행합니다.

```powershell
.\start-app.ps1
```

이 명령은 로컬 서버를 켜고, Edge 또는 Chrome을 모바일 앱 크기의 독립 창으로 엽니다.

Windows 프로그램처럼 바탕화면과 시작 메뉴에 등록하려면 아래 명령을 실행합니다.

```powershell
powershell -ExecutionPolicy Bypass -File .\install-windows-app.ps1
```

설치 후에는 `내차 유지보수 AI 대시보드` 바로가기를 실행하면 됩니다.

## Electron 데스크톱 앱

Node.js/npm 설치 후에는 Electron 앱으로 실행할 수 있습니다.

```powershell
npm install
npm start
```

Windows 실행 파일을 만들려면 아래 명령을 사용합니다.

```powershell
npm run build:win
```

## 현재 포함된 기능

- 차량 유지보수 위험도 요약
- 엔진오일, 타이어, 검사 일정 등 핵심 지표
- AI 점검 제안 새로고침
- 정비 일정 최적화 보기
- 최근 정비 기록 검색
- 새 정비 기록 추가

## 파일 구조

- `index.html`: 화면 구조
- `styles.css`: 반응형 대시보드 스타일
- `app.js`: 샘플 데이터와 인터랙션
