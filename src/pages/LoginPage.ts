import type { Page, Locator } from '@playwright/test';
export class LoginPage {

    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;

    readonly errorMessage: Locator;

    constructor(private readonly page: Page) {
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password')
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async naviagte(): Promise<void> {
        await this.page.goto('/');
    }

    async login(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

}