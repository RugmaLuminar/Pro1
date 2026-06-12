import{test,expect} from '@playwright/test';

test.beforeEach(async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

})

test("dropdown",async({page})=>
{
    let daydropdown=page.locator('select[class="day"]');
    await daydropdown.selectOption("02");
    await page.waitForTimeout(2000);

    let monthdropdown=page.locator('select[class="middle month"]');
    await monthdropdown.selectOption({label:'JUN'})
    await page.waitForTimeout(2000);
    let yeardropdown=page.locator('select[class="year"]');
    await yeardropdown.selectOption({index:2})
 await page.waitForTimeout(2000);

 const dayvalue=await daydropdown.inputValue();
 console.log("selected date="+dayvalue);

 const daycount=await page.locator('select[class="day"] option').count();
 console.log("daycount="+daycount);

})