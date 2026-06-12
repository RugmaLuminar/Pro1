import {test,expect} from '@playwright/test';

test("Copypaste",async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
    const fullname=await page.getByPlaceholder("Enter your full name");
    
    await fullname.fill("abc");
    await fullname.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(2000);
})

test.only("Selection",async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
     const fullname=await page.getByPlaceholder("Enter your full name");
    
    await fullname.fill("sandeep krishna");
    await fullname.click();
    await fullname.press('Home');
    //await page.keyboard.down('Shift')
    for(let i=1;i<=7;i++)
    {
        await page.keyboard.press('Shift+ArrowRight');
    }
    //await page.keyboard.up('Shift');
    await page.keyboard.press('Control+C');
   // await page.keyboard.press('Backspace');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(2000);

})