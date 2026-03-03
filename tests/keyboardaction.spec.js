const {test, expect} = require('@playwright/test')

test("Keyboard actions test", async ({page}) => {
    await page.goto("https://www.google.com/")

    // await page.locator("#APjFqb").fill("Vignesh Aravind")

    // // await page.keyboard.press("Enter")
    // await page.keyboard.press("Control+a")

    // await page.waitForTimeout(3000)

    // await page.keyboard.press("Control+c")

    // await page.waitForTimeout(3000)

    // await page.keyboard.press("Backspace")

    // await page.waitForTimeout(3000)

    // await page.keyboard.press("Control+v")

    // await page.waitForTimeout(3000)

    await page.locator("#APjFqb").focus()

    await page.keyboard.type("Vignesh Aravind!")

    await page.waitForTimeout(2000)

    await page.keyboard.press("ArrowLeft")

    await page.waitForTimeout(2000)

    await page.keyboard.down("Shift")

    await page.waitForTimeout(2000)

    for (let i=0; i<8; i++)
    {
        await page.keyboard.press("ArrowLeft")
    }

    await page.waitForTimeout(2000)

    await page.keyboard.up("Shift")

    await page.waitForTimeout(2000)

    await page.keyboard.press("Backspace")
})