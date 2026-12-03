const { test, expect } = require('../../fixtures/baseTest');
const users = require('../../test-data/users.json');
 
// start these tests logged out
test.use({ storageState: { cookies: [], origins: [] } });
 
test.describe('Login @smoke', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });
 
  test('valid user lands on the products page', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });
 
  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.login(users.locked.username, users.locked.password);
    await expect(loginPage.error).toContainText('locked out');
  });
 
  test('wrong password shows an error', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await expect(loginPage.error).toContainText('do not match');
  });
 
  test('empty credentials show a required-field error', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.error).toContainText('Username is required');
  });
});
