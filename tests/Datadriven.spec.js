import{test,expect} from '@playwright/test';
//const testdata=JSON.parse(JSON.stringify(require("../Data/TestData.json")));
const testdata=require("../TestData/data.json");

test.describe("Login test",function(){
     for(const data of testdata)
         {
             test(`login with users ${data.username}`,async({page})=>
             {
                  await page.goto("https://www.facebook.com");
                  await page.locator('#email').fill(data.username);
                   await page.locator('#pass').fill(data.password);
                    await page.locator('button[name="login"]').click();
                     await page.waitForTimeout(2000);
                    })
                }
                 })