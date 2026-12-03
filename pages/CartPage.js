const { BasePage } = require('./BasePage');
 
class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.itemNames = page.locator('.inventory_item_name');
    this.checkoutBtn = page.getByRole('button', { name: 'Checkout' });
  }
 
  async checkout() {
    await this.checkoutBtn.click();
  }
}
 
module.exports = { CartPage };
