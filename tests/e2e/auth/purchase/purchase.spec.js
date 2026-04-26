const { test, expect } = require('playwright/test');
const { LoginPage } = require('../../../../pages/LoginPage');
const { HomePage } = require('../../../../pages/HomePage');
const { CartPage } = require('../../../../pages/CartPage');
const { CheckoutPage } = require('../../../../pages/CheckoutPage');
const { log } = require('node:console');



test.describe('E2E Auth Flow - Purchase', async () => {
	test('User should be able to add item to cart and complete purchase', async ({ page }) => {

		const loginPage = new LoginPage(page);
		const homePage = new HomePage(page);
		const cartPage = new CartPage(page);
		const checkoutPage = new CheckoutPage(page);

		await loginPage.goto();
		await loginPage.login('standard_user', 'secret_sauce');
		await homePage.verifyLoginSuccess();
		await expect(page.locator('text=Swag Labs')).toBeVisible();
		await homePage.selectItem('Sauce Labs Bike Light');

		await homePage.clickCart();
		await cartPage.verifyItemInCart('Sauce Labs Bike Light');
		await cartPage.clickCheckout();
		await checkoutPage.fillCheckoutForm('John', 'Doe', '12345');
		await checkoutPage.clickContinue();
		await checkoutPage.clickFinish();
		await checkoutPage.verifyCheckoutComplete();

		await page.pause();
	})

})