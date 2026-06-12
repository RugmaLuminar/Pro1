import { SaucedemoBasepage } from "./SaucedemoBasePage";

export class SaucedemoLogin extends SaucedemoBasepage
{

     constructor(page)
    {
        super(page);
        this.usernametextbox=page.locator('[data-test="username"]');
        this.passwordtextbox=page.locator('[data-test="password"]');
        this.loginbutton=page.locator('[data-test="login-button"]')
    }

async login(username,pswd)
{
    await this.usernametextbox.fill(username);
    await this.passwordtextbox.fill(pswd);
    await this.loginbutton.click();
}

// async titleVerification(title)
// {
// await this.verifyTitle(title);
// }

}