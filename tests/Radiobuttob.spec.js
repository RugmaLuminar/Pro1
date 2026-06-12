import{test,expect} from '@playwright/test';

test.beforeEach(async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

})

test("Radio button",async({page})=>
{
let femaleradio=page.getByLabel("Female");
let femalecheck=await femaleradio.isChecked();
if(!(femalecheck))
{
    femaleradio.check();
}
await page.waitForTimeout(2000);
await expect(femaleradio).toBeChecked();

})