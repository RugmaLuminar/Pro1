import{test,expect} from '@playwright/test';

test("First test",async({page})=>
{
    await page.goto("https://www.google.com");
    console.log("first test");
    
    expect("helloo welcome").toContain("welcome")
})

test("second test",async()=>
{
    console.log("second test");
    
})



