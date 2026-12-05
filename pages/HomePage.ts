import type { Page } from '@playwright/test';
export class HomePage {
  constructor(private readonly page: Page) {}
  get welcome() { return this.page.getByText('Welcome to our store', {exact:true}); }
  get register() { return this.page.getByRole('link',{name:'Register',exact:true}); }
  get login() { return this.page.getByRole('link',{name:'Log in',exact:true}); }
  async goto() { await this.page.goto('/'); }
}
