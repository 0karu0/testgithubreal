import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
test('AT-REG-001 회원가입 화면 진입', async ({page}) => {
  const p = new RegisterPage(page);
  await p.goto();
  await expect(p.heading).toBeVisible();
});
test('AT-REG-012 Newsletter 기본 체크', async ({page}) => {
  const p = new RegisterPage(page);
  await p.goto();
  await expect(p.newsletter).toBeChecked();
});
test('AT-REG-013 Newsletter 체크 해제', async ({page}) => {
  const p = new RegisterPage(page);
  await p.goto();
  await p.newsletter.uncheck(); await expect(p.newsletter).not.toBeChecked();
});
