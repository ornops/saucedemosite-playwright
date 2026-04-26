class CartPage {
	constructor(page) {
		this.page = page;
		this.cartItems = '.cart_item';
		this.checkoutButton = '#checkout';
	}

	async verifyItemInCart(itemName) {
		await this.page.waitForSelector(`text=${itemName}`);
	}
	async clickCheckout() {
		await this.page.click(this.checkoutButton)
	}
}

module.exports = { CartPage };