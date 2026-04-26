class CheckoutPage {
	constructor(page) {
		this.page = page;
		this.firstNameInput = '#first-name';
		this.lastNameInput = '#last-name';
		this.postalCodeInput = '#postal-code';
	}

	async fillCheckoutForm(firstName, lastName, postalCode) {
		await this.page.fill(this.firstNameInput, firstName);
		await this.page.fill(this.lastNameInput, lastName);
		await this.page.fill(this.postalCodeInput, postalCode);
	}
	async clickContinue() {
		await this.page.click('#continue');
	}
	async clickFinish() {
		await this.page.click('#finish');
	}
	async verifyCheckoutComplete() {
		await this.page.waitForSelector('text=THANK YOU FOR YOUR ORDER');
	}
}

module.exports = { CheckoutPage };