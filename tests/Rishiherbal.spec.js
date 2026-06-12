import{test,expect} from '@playwright/test'

test("Fblogin",async({page})=>
{
    await page.goto("https://rishiherbalindia.linker.store/");
    await page.getByTitle("My Account").click();

    await page.locator("//*[@id='top-links']/ul/li[1]/ul/li[5]/a").click();
    await page.locator("//*[@id='cont-login-with-email']/form/div[1]/input").fill("abc");
    await page.locator("//*[@id='cont-login-with-email']/form/div[2]/input").fill("abc");
    await page.getByRole("button",{name:"Log in"}).click();
     
    await page.waitForTimeout(2000);
});
