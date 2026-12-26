import { Page, Locator } from "@playwright/test";
import { TESTDATA } from "../testData";

export class LoginPage{
    page: Page;
    username: Locator;
    password: Locator;
    loginbutton: Locator;


constructor(page:Page)
{
    this.page = page;
    this.username = page.locator("#user-name");
    this.password = page.locator("#password");
    this.loginbutton = page.locator("#login-button");
}

async openApplication() {
    await this.page.goto("/");
}

async dologin(){
    await this.username.fill(TESTDATA.user.username);
    await this.password.fill(TESTDATA.user.password);
    await this.loginbutton.click();
}

}


