import{test,expect} from '@playwright/test';

test("Double and Right click",async({page})=>
{
    await page.goto("https://demoqa.com/buttons");
   // await page.waitForLoadState();
    await page.locator("#doubleClickBtn").dblclick();
    await expect(page.locator("#doubleClickMessage")).toHaveText("You have done a double click");
    await page.waitForTimeout(2000);
    
    await page.locator("#rightClickBtn").click({button:'right'});
    await expect(page.locator("#rightClickMessage")).toHaveText("You have done a right click");
     await page.waitForTimeout(2000);

})