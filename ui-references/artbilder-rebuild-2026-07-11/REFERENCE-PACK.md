# Artbilder Rebuild Reference Pack — 2026-07-11

## Hard gate

- 모바일 전용과 PC 전용 레퍼런스를 섞지 않는다.
- 구현 시작 전 각 트랙에 실제 PNG 화면 캡처가 최소 12장 있어야 한다.
- URL 목록만으로는 수집으로 계산하지 않는다.
- PNG 헤더, 가로·세로 크기, 파일 수를 스크립트로 검증한 결과만 카운트한다.
- 빈 화면·에러 페이지는 제외한다. 쿠키/뉴스레터 오버레이가 있어도 배경 화면 구조를 읽을 수 없는 경우 제외한다.
- 각 트랙은 구현 전 서로 다른 HTML 시안 3개를 만들고 PNG로 렌더링한다.
- 시안 PNG를 비교하기 전 React 제품 코드를 작성하지 않는다.

## Verified inventory

- 자동 수집 후보 검증: `verified-counts.json`
- 최종 수동 선별 목록: `selected-reference-manifest.json`
- 최종 파일·크기 검증: `selected-reference-verification.json`
- 캡처 메타데이터: `capture-manifest.json`
- 모바일 전용 캡처: `mobile/screens/*.png`
- PC 전용 캡처: `desktop/screens/*.png`
- 자동 수집된 유효 PNG 후보: 모바일 17장, PC 15장
- 팝업·빈 화면·오류를 수동 제외한 최종 모바일 레퍼런스: **12장**
- 팝업·빈 화면·오류를 수동 제외한 최종 PC 레퍼런스: **12장**
- 요구 최소치: 각 12장
- 최종 선택 파일·PNG 크기 게이트: **PASS**

## Mobile-only direction

Primary references:
- DAILYLOOK / ThirdLove / Warby Parker: 단일 질문, 명확한 선택, 짧은 단계형 개인화
- Vogue Runway mobile: 전신 룩을 크게, 텍스트는 보조
- MUSINSA Snap: 실제 착장 중심 탐색
- 29CM mobile: 이미지와 짧은 에디토리얼 카피
- Aritzia / Everlane / Nike mobile: 상품보다 룩과 카테고리를 빠르게 넘기는 모바일 리듬

Apply:
1. 한 화면 한 결정.
2. 하단 고정 다음 CTA.
3. 전체 폼을 한꺼번에 노출하지 않는다.
4. 결과는 전신 이미지가 뷰포트 대부분을 차지한다.
5. 추천 이유는 bottom sheet 또는 접이식 정보로 내린다.
6. 모바일은 데스크톱 레이아웃을 줄인 버전이 아니라 thumb-first 독립 제품이다.

Avoid:
- 긴 설문 카드 그리드
- 작은 2열 전신 이미지
- SaaS 대시보드형 검은 패널
- 화면 상단을 차지하는 설명문
- 이메일 강제 게이트

## Desktop-only direction

Primary references:
- Vogue Runway collection pages: 균일한 전신 룩 비교, 큰 갤러리, 강한 패션 정보 위계
- Numéro / AnOther / Hypebeast: lead story와 secondary grid의 비대칭 편집
- EQL / W Concept / 29CM: 커머스 가능한 에디토리얼 모듈
- Vogue Shopping: 넓은 화면에서 이미지·기사·상품 연결

Apply:
1. 1440px 넓은 캔버스를 적극 사용한다.
2. 좌측 프로필 rail + 중앙 대형 룩 stage + 우측 스타일 근거/아이템 rail 구조를 우선 검토한다.
3. 여러 룩을 동시에 비교할 수 있어야 한다.
4. 이미지 크기와 여백의 비대칭으로 에디토리얼 위계를 만든다.
5. 긴 텍스트 카드 대신 짧은 캡션과 룩 번호를 사용한다.
6. PC 버전은 모바일과 컴포넌트 배열을 공유하지 않는 독립 정보 구조다.

Avoid:
- 반응형 카드 스택
- 동일 크기 SaaS 카드 반복
- 지나친 modal/쿠키 배너형 UI
- 이미지보다 큰 설정 폼
- 범용 Vercel/Linear 무드

## Product wedge

사용자가 자신의 체형을 판정받는 서비스가 아니라, **오늘 입을 전신 실루엣을 빠르게 비교하고 선택하는 스타일 디렉터**다.

- 입력: 옷을 입을 때 자주 생기는 현상 + 원하는 인상 + 상황
- 출력: 1순위 전신 룩, 대안 룩, 상의/하의/신발 공식, 선택 근거
- 언어: 결점·교정·보완 대신 선·길이·볼륨·균형·강조
- 모바일: 빠른 선택과 한 장의 결론
- PC: 여러 룩 비교와 디테일 탐색
