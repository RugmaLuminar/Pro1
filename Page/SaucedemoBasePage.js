import{expect} from '@playwright/test'
export class SaucedemoBasepage{
    constructor(page){
         this.page=page; //initialise page details to this class variable 'page'   
          }

async navigate(url){ 
await this.page.goto(url);
}
async verifyTitle(expectedtitle){
 await expect(this.page).toHaveTitle(expectedtitle);
}
async verifyURL(expectedURL) {
    await expect(this.page).toHaveURL(expectedURL);
 }
 
 async waitForElementVisible(locator) 
 { await expect(locator).toBeVisible();

  }}