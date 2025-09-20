// setup/login-helper.js
async function login(page, email, password) {
  await page.goto('https://staging.erpz.in/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('srinivas@yopmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('password');
  await page.getByRole('button', { name: 'Sign in' }).click();

}

module.exports = { login };
