import {test,expect} from '@playwright/test';
import{SaucedemoLogin} from '../../Page/SaucedemoLogin.js';
import { SaucedemoHomePage } from '../../Page/SaucedemoHomePage.js';
test.describe('Saucedemo', () => {
 let login, hp;
    
test.beforeEach("Saucetest",async({page})=>
{  
await page.goto("https://www.saucedemo.com/");
     login=new SaucedemoLogin(page);
     hp=new SaucedemoHomePage(page);
    await login.login("standard_user","secret_sauce");
    await page.waitForTimeout(2000);
})
test("login title",async()=>
{
    await login.verifyTitle("Swag Labs");
})
test("SauceHometest",async({page})=>
{
    await hp.textVisibility();
    await hp.buttonVisibility();
    await hp.addtocart();
    await page.waitForTimeout(2000);
})
});