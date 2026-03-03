const {test, expect} = require('@playwright/test')

test("Valid Login", async ({page}) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin")

    await page.locator("input[name='password']").fill("admin1234")

    await page.locator("//button[@type='submit']").click()

    await page.waitForTimeout(3000)

    await expect(page).toHaveURL(/dashboard/)

    await page.getByAltText("profile picture").first().click()

    await page.waitForTimeout(5000)

    await page.locator("(//a[@role='menuitem'])[4]").click()

    // await page.locator("Logout").click()

    // await page.waitForTimeout(3000)

    // await expect(page).toHaveURL(/login/)

}
)