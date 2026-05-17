const { test, expect } = require('playwright/test');
const { LoginPage } = require('../../../../pages/LoginPage');
const { HomePage } = require('../../../../pages/HomePage');

test.describe('E2E Auth Flow - Valid Login', async () => {

	test('User should be able to login successfully with valid credentials', async ({ page }) => {
		const loginPage = new LoginPage(page);
		const homePage = new HomePage(page);

		await loginPage.goto('standard_user', 'secret_sauce');
	})
})