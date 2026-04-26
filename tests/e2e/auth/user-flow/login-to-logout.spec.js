const { test, expect } = require('playwright/test');
const { LoginPage } = require('../../../../pages/LoginPage');
const { HomePage } = require('../../../../pages/HomePage');

test.describe('E2E Auth Flow - Login to Logout', async () => {

	test('User should be able to login and logout successfully', async ({ page }) => {
		const loginPage = new LoginPage(page);
		const homePage = new HomePage(page);

		await loginPage.goto();
		await loginPage.login('standard_user', 'secret_sauce');
		await homePage.verifyLoginSuccess();
		await expect(page.locator('text=Swag Labs')).toBeVisible();
		await homePage.logout();
		await homePage.verifyLogout();
		await expect(page.locator('text=Login')).toBeVisible();
		await page.pause();

	})

})