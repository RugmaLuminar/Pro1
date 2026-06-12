import{test,expect} from '@playwright/test';

test("Mouse hover",async({page})=>
{
    await page.goto("https://www.ebay.com/");
    await page.waitForLoadState();
    await page.getByRole("link",{name:"Electronics"}).hover();
    await page.getByRole("link",{name:"Smartphones and accessories"}).click();
})

test.only("DragandDrop",async({page})=>
{
    await page.goto("https://testautomationcentral.com/demo/drag_and_drop.html");
    const source1=page.locator("#draggable");
    const dest=page.locator("#droppable");
    await source1.dragTo(dest);
    await page.waitForTimeout(2000);
 const message=await page.locator("#drop-message").textContent();
 console.log(message);

 expect(message).toBe("Dropped successfully!")
 

})