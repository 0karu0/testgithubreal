import type { Page } from '@playwright/test';
export class RegisterPage {
  constructor(private readonly page: Page) {}
  get heading() { return this.page.getByRole('heading',{name:'Register',exact:true}); }
  get newsletter() { return this.page.locator('#Newsletter'); }
  async goto() { await this.page.goto('/register'); }
}
