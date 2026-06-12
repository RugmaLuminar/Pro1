import{test,expect} from '@playwright/test';
const testdata=require("../utils/data.json");

test.describe("Login Test",function()
{
 for(let data of testdata)
 {
    test(`fb login ${data.id}`,async({page})=>
    {
        await page.goto("https://www.facebook.com");
        await page.getByPlaceholder("Email address or phone number").fill(data.email);
       await page.getByPlaceholder("Password").fill(data.password);
       await page.getByRole("button",{name:"Log in"}).click();
    })
 }


})