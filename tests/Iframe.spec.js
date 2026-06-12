import{test,expect} from '@playwright/test';

test("Iframe Handling",async({page})=>
{
await page.goto("https://vinothqaacademy.com/iframe/");
 const allframes=await page.frames();
 console.log("Total no of frames="+allframes.length);

 for(let f of allframes)
 {
    console.log("frameName="+f.name());
    console.log("Frameurl="+f.url());
      
 }
 const firstframe=await page.frame("employeetable");
 await firstframe.locator("#nameInput").fill("arya");
await page.waitForTimeout(2000);
});