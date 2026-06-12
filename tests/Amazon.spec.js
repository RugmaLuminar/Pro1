import {test,expect} from '@playwright/test';

test('Amazon search',async({page})=>
{
    await page.goto("https://www.amazon.in/");
    const search=page.locator("#twotabsearchtextbox");
    await search.click();
    await search.fill("samsung phones");
    for(let i=1;i<7;i++)
    {
        await page.keyboard.press('Shift+ArrowLeft');
    }
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Enter');
    console.log(page.url());
    await expect(page).toHaveURL(/.*Samsung.*/i);
})