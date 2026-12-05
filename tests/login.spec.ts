import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
test('AT-LOGIN-001 로그인 화면 진입', async ({page}) => {
  const p = new LoginPage(page);
  await p.goto();
  await expect(p.heading).toBeVisible();
});
test('AT-LOGIN-008 비밀번호 기본 마스킹', async ({page}) => {
  const p = new LoginPage(page);
  await p.goto();
  await expect(p.password).toHaveAttribute('type','password');
});
test('AT-LOGIN-010 Remember me 기본 상태', async ({page}) => {
  const p = new LoginPage(page);
  await p.goto();
  await expect(p.remember).not.toBeChecked();
});
