import {test} from "@playwright/test";
import LoginPage from "../pages/LoginPage";
import { log } from "console";

test ("login", async ({page}) => {
    
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername('standard_user');
    await loginPage.fillPassword('secret_sauce');
    
    const homePage = await loginPage.clickLoginBtn();
    await homePage.expectServiceTitleToBeVisible();



})
