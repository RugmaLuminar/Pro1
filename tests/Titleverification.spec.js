import{test,expect} from '@playwright/test'

test("title verification",async({page})=>
{
    await page.goto("https://www.facebook.com");
    const title=await page.title();
    console.log("title="+title);
    await expect(page).toHaveTitle("Facebook");
     
})

