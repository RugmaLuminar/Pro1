import{test,expect} from '@playwright/test';

test("File upload",async({page})=>
{
    await page.goto("https://demo.automationtesting.in/FileUpload.html");
    const uploadbutton=await page.locator("#input-4");
    uploadbutton.setInputFiles("C:\\Users\\Admin\\Downloads\\Playwright_Interview_QA_Guide.pdf");
    await page.waitForTimeout(2000);
    await page.getByRole("button",{name:"Upload"}).click();
    await page.waitForTimeout(2000);
    
})
