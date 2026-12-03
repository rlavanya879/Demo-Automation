const { test, expect } = require('../../fixtures/baseTest');
const checkoutData = require('../../test-data/checkout.json');
 
test.describe('Checkout @regression', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.open();
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
  });
 
  test('complete purchase end to end @smoke', async ({ cartPage, checkoutPage }) => {
    await cartPage.checkout();
    await checkoutPage.fillDetails(checkoutData.valid);
    await checkoutPage.continueToOverview();
    await checkoutPage.finish();
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
  });
 
  test('missing first name shows a validation error', async ({ cartPage, checkoutPage }) => {
    await cartPage.checkout();
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});
