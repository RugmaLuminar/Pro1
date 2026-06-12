import{test,expect} from '@playwright/test';

test.beforeEach(async({page})=>
{
    await page.goto("https://demo.automationtesting.in/Alerts.html");
})

test("simple alert",async({page})=>
{
   page.on('dialog',async dialog=>
   {
 expect(dialog.type()).toContain("alert");
 console.log(dialog.message());
 expect(dialog.message()).toContain("I am an alert box!");
 await dialog.accept();
   }) 

   await page.getByRole("button",{name:"    click the button to display an  alert box"}).click();
})

test("confirmation alert",async({page})=>
{
    await page.getByRole("link",{name:"Alert with OK & Cancel "}).click();
    page.on('dialog',async dialog=>
    {
        expect(dialog.type()).toContain("confirm");
expect(dialog.message()).toContain("Press a Button !");
dialog.accept();
//dialog.dismiss(); //to cancel alert
    });

    await page.getByRole("button",{name:"click the button to display a confirm box "}).click();
    await expect(page.locator("#demo")).toHaveText("You Pressed OK")
})

let inputvalue="arya";
test.only("prompt alert",async({page})=>
{
    await page.getByRole("link",{name:"Alert with Textbox "}).click();

    page.on('dialog',async dialog=>
    {
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain("Please enter your name");
        await dialog.accept(inputvalue);

    })

    await page.getByRole("button",{name:"click the button to demonstrate the prompt box "}).click();
    await expect(page.locator("#demo1")).toHaveText(`Hello ${inputvalue}  How are you today`);
})