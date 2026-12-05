# 테스트 계획 초안
공개 데모, Chromium 우선, 단일 worker, retries 0. Manual QA로 DOM/정책 확인 후 자동화. P0 핵심 구매/인증, P1 주요 기능, P2 부가 기능. 우선순위는 임시 기준.
정상/예외/경계값/상태 전이/회귀 테스트 적용. 입력 정책 확인 후 경계값 확정. 각 테스트 독립 context 사용. 계정 기반 및 서버 상태 변경 테스트는 승인 후 제한 실행.
HTML report, 실패 screenshot/video/trace 보관(민감정보 제외). 결과 상태 Not Run/Pass/Fail/Blocked/Skipped 구분. 실제 실행 증적 없이는 Pass 금지.
