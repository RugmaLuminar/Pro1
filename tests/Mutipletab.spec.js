import{test,expect} from '@playwright/test';

test("mutiple tab",async({context})=>
{
    const page1=await context.newPage();
   await  page1.goto("https://www.facebook.com");
   const title=await page1.title();
   console.log("page 1 title is:"+title);

   const page2=await context.newPage();

   await  page2.goto("https://www.google.com");
   const googletitle=await page2.title();
   console.log("page 1 title is:"+googletitle);
})

test.only("multitab",async({context})=>
{
    const page1=await context.newPage();
    await page1.goto("https://demo.guru99.com/popup.php");

   const [newpage]=await Promise.all([
context.waitForEvent("page"),
page1.getByRole("link",{name:"Click Here"}).click()
])

await newpage.waitForLoadState();
await newpage.locator("input[name='emailid']").fill("abc@gmail.com");
await newpage.waitForTimeout(2000);
await newpage.close();
await page1.bringToFront();
await page1.waitForTimeout(2000);


})