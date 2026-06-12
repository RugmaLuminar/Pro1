// import { test, expect } from '@playwright/test';
// import { SauceLogin } from '../../Page/SauceLogin.js';
// import { SauceHomePage } from '../../Page/SauceHomePage.js';

// test.describe('Home Page Feature', () => {
//   let lp, hp;

//   test.beforeEach(async ({ page }) => {
//     lp = new SauceLogin(page);
//     hp = new SauceHomePage(page);

//     await lp.navigate('https://www.saucedemo.com');
//     await lp.login('standard_user', 'secret_sauce');
//   });

//   test('verify url', async ({ page }) => {
//     await lp.verifyURL('https://www.saucedemo.com/inventory.html');
//   });


// test('Verify home page title', async () => {
//     await hp.verifyHomePageLoaded();
//   });

//   test('Add product to cart from home page', async ({ page }) => {
//     await hp.addProductToCart();
//     await hp.goToCart();
//     await hp.verifyURL('https://www.saucedemo.com/cart.html');
//   });

// });