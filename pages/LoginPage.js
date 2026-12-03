const { BasePage } = require('./BasePage');
 
class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.error = page.locator('[data-test="error"]');
  }
 
  async goto() {
    await this.navigate('/');
  }
 
  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }
}
 
module.exports = { LoginPage };
