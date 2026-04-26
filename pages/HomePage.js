class HomePage {
	constructor(page) {
		this.page = page;
		this.profileIcon = '#react-burger-menu-btn';
		this.logoutButton = '#logout_sidebar_link';
		this.dashboardText = 'text=Swag Labs';
		this.cartIcon = '.shopping_cart_link';
	}

	async verifyLoginSuccess() {
		await this.page.waitForSelector(this.dashboardText);
	}

	async logout() {
		await this.page.click(this.profileIcon);
		await this.page.click(this.logoutButton);
	}

	async verifyLogout() {
		await this.page.waitForSelector('text=Login');
	}

	async selectItem(itemName) {
		await this.page.click(`text=${itemName}`);
		await this.page.getByRole('button', { name: 'Add to cart' }).click();
	}
	async clickCart() {
		await this.page.click(this.cartIcon);
	}


}

module.exports = { HomePage };