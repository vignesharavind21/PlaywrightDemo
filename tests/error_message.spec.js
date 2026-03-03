const {test, expect} = require('@playwright/test')

test.use({viewport:{width:1100, height:600}})

test("verify error message", async ({page}) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)

    await page.getByPlaceholder("Username").fill("qwerty")

    await page.getByPlaceholder("Password").fill("qwerqwqw")

    await page.locator("//button[@type='submit']").click()

    await page.locator("//button[@type='submit']").screenshot({path: 'screenshot.png'})

    const errorMessage = await page.locator("//p[contains(@class, 'alert-content-text')]").textContent()

    console.log("Error message is "+ errorMessage)

    expect(errorMessage.includes("Invalid")).toBeTruthy()
    // expect(errorMessage.includes("hello")).toBeTruthy()   // false

    expect(errorMessage === "Invalid credentials").toBeTruthy()

    //p[contains(@class, 'alert')]

    //p[contains(@class, 'alert')]

})