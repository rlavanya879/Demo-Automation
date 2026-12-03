const { BasePage } = require('./BasePage');
 
class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueBtn = page.getByRole('button', { name: 'Continue' });
    this.finishBtn = page.getByRole('button', { name: 'Finish' });
    this.confirmation = page.locator('.complete-header');
    this.error = page.locator('[data-test="error"]');
  }
 
  async fillDetails({ firstName, lastName, postalCode }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }
 
  async continueToOverview() {
    await this.continueBtn.click();
  }
 
  async finish() {
    await this.finishBtn.click();
  }
}
 
module.exports = { CheckoutPage };
