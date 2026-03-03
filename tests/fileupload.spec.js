const {test, expect} = require('@playwright/test')

test("File upload test", async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/upload")

    await page.locator("#file-upload").setInputFiles("./upload/test.jpg")

    await page.waitForTimeout(3000)

    await page.locator("#file-submit").click()

    expect(await page.locator("//h3")).toHaveText("File Uploaded!")

})