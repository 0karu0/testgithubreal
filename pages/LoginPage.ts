import type { Page } from '@playwright/test';
export class LoginPage {
  constructor(private readonly page: Page) {}
  get heading() { return this.page.getByRole('heading',{name:'Welcome, Please Sign In!'}); }
  get password() { return this.page.locator('#Password'); }
  get remember() { return this.page.locator('#RememberMe'); }
  async goto() { await this.page.goto('/login'); }
}
