import { Page } from "@playwright/test";
import { error } from "console";
import HomePage from "./HomePage";


export default class LoginPage {

    private readonly UsernameInputSelector = "#user-name";
    private readonly PasswordInputSelector = "#password";
    private readonly LoginButtonSelector = "#login-button";


    constructor(private page: Page) {

    }

    async navigateToLoginPage() {
        await this.page.goto("https://www.saucedemo.com/");
    }

    async fillUsername(username: string) {

        await this.page.locator(this.UsernameInputSelector).fill(username);
    }

    async fillPassword(password: string) {
        await this.page.locator(this.PasswordInputSelector).fill(password);
    }

    async clickLoginBtn() {
        await this.page
            .locator(this.LoginButtonSelector).click().catch((error) => {
                console.error(`error clickin login button: ' ${error}`);
                throw error;
            })
        

    const homePage = new HomePage(this.page);
        return homePage;       

        }


}