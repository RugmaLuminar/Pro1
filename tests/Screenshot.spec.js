import{test,expect} from '@playwright/test';

test("Screenshot",async({page})=>
{
    await page.goto("https://www.amazon.in/");
    await page.screenshot({path:".//Screenshot//amazonpage.png",fullPage:true});
    const search=await page.locator("#twotabsearchtextbox");
    await search.screenshot({path:".//Screenshot//search.png"});
})