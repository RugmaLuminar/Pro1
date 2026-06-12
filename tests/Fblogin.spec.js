import{test,expect} from '@playwright/test'

test("Fblogin",async({page})=>
{
    await page.goto("https://www.facebook.com");
    await expect(page).toHaveTitle("Facebook – log in or sign up");
    await page.getByRole("textbox",{name:"Email address or phone number"}).fill("abc@gmail.com");
    await page.getByPlaceholder("Password").fill("abc");
    await  page.getByRole('link', { name: 'Log in' }).click();
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL("https://www.facebook.com");
})
