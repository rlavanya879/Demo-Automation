const { BasePage } = require('./BasePage');
 
class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('.title');
    this.items = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }
 
  async open() {
    await this.navigate('/inventory.html');
  }
 
  async addToCart(productName) {
    await this.items
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }
 
  async removeFromCart(productName) {
    await this.items
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click();
  }
 
  async openCart() {
    await this.cartLink.click();
  }
}
 
module.exports = { InventoryPage };
