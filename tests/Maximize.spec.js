import{test} from '@playwright/test';

//test.use({viewport:{width:1000,height:420}})
test("maximize",async({page})=>
{
    console.log(await page.viewportSize().width);
    console.log(await page.viewportSize().height);

    await page.goto("https://www.facebook.com");
})