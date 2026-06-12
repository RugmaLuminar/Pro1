import{test,expect} from '@playwright/test';

test.beforeEach(async({page})=>
{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

})

test("title verify",async({page})=>
{ 
    await expect(page).toHaveTitle("Rediff");
})

test("button disable",async({page})=>
{
     await expect(page.locator("#Register")).toBeDisabled();

})

test("field Editable",async({page})=>
{
    await expect(page.getByPlaceholder("Enter your full name")).toBeEditable();
})

test("logo visibility",async({page})=>
{
    await expect(page.getByTitle("Rediffmail")).toBeVisible();
})

test.only("nonretrying assertions",async()=>
{
    let falsevalue=null;
    expect(falsevalue).toBeFalsy();
    
    let Password="abc";
    expect(Password).toBeTruthy();

    let nullvalue=null;
    expect(nullvalue).toBeNull();

    let message="account succeesfullly created";
    expect(message).toContain("created");
})