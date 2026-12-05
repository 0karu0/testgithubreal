# nopCommerce Web QA
QA Engineer 포트폴리오 | 작성자: 손윤수
대상: https://demo.nopcommerce.com/ | Manual QA + Automation QA

## 시작하기 (Windows / Codex)
ZIP 압축 해제 후 이 폴더를 Codex에서 프로젝트로 연다. Node.js LTS 설치 여부를 확인한다.
```sh
npm install
npx playwright install chromium
npx playwright test --list
```
실제 DOM 확인 및 실행 승인 후 `npm test`를 실행한다. `npm run report`로 리포트를 확인한다.
초기 코드는 9개 테스트 초안이며 실제 사이트 실행 및 locator 검증은 미완료다. 공개 데모에서는 조회 및 비저장 UI 동작만 초기 실행한다.
문서: docs/Problem_Definition.md, Requirements.md, Service_Analysis.md, Test_Plan.md, Test_Cases.md, Project_Status.md.
