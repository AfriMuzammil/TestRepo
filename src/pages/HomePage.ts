import { Page, expect } from "@playwright/test";

export default class HomePage {
    private readonly titleLocator = "Swag Labs";

    constructor(private page: Page) {}

    async expectServiceTitleToBeVisible() {
        
        await expect(this.page.locator(`title:has-text("${this.titleLocator}")`)).toBeVisible({ timeout: 15000 });
    }
}
