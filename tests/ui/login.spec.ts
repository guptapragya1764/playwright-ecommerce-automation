import { test, expect } from '../../src/fixtures/testFixtures';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Customer Authenticator', () => {
    test.beforeEach(async ({ loginPage }) => {
        loginPage.naviagte();
    })

    test('Customer can login with valid credentials', { tag: ['@smoke', '@regression'] }, async ({ page, loginPage, inventoryPage }) => {

        await test.step('Login with valid credential', async () => {
            await loginPage.login(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);
        })

        await test.step('Verify successful login', async () => {
            await expect(page).toHaveURL(/inventory.html$/);
            await expect(inventoryPage.heading).toHaveText('Products');
            await expect(inventoryPage.products.first()).toBeVisible();
        })
    })

    test('Locked customer can not access the application', { tag: '@regression' }, async({loginPage}) => {

        await loginPage.login('locked_out_user',process.env.TEST_PASSWORD!)
        await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
    })
})