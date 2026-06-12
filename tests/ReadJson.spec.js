import{test,expect} from '@playwright/test';
const data=require("../utils/logindata.json");

test("Fb login",async({page})=>
{
    await page.goto("https://www.facebook.com");
    await page.getByPlaceholder("Email address or phone number").fill(data.email);
    await page.getByPlaceholder("Password").fill(data.password);
    await page.getByRole("button",{name:"Log in"}).click();
})
