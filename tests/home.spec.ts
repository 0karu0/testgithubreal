import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
test('AT-HOME-001 메인 페이지 정상 접속', async ({page}) => {
  const p = new HomePage(page);
  await p.goto();
  await expect(p.welcome).toBeVisible();
});
test('AT-HOME-003 Register 화면 이동', async ({page}) => {
  const p = new HomePage(page);
  await p.goto();
  await p.register.click(); await expect(page).toHaveURL(/\/register/);
});
test('AT-HOME-004 Log in 화면 이동', async ({page}) => {
  const p = new HomePage(page);
  await p.goto();
  await p.login.click(); await expect(page).toHaveURL(/\/login/);
});
