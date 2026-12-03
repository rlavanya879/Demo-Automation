const { test, expect } = require('../../fixtures/baseTest');
 
const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';
 
test.describe('Cart @regression', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
  });
 
  test('adding one product updates the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(BACKPACK);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
 
  test('adding two products shows a count of two', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.addToCart(BIKE_LIGHT);
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });
 
  test('removing a product clears the badge', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.removeFromCart(BACKPACK);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
 
  test('added product appears on the cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([BACKPACK]);
  });
});
