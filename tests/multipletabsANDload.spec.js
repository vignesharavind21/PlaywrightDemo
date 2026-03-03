const { test, expect } = require ('@playwright/test')

test.skip("Multiple tabs", async ({browser}) => {

    const context = await browser.newContext()

    const page = await context.newPage()

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const [newPage] = await Promise.all
    (
        [
            context.waitForEvent("page"),

            page.locator("(//a[@href='https://youtube.com/MukeshOtwani'])[1]").click()
        ]
    )

    await newPage.locator("//input[@class='ytSearchboxComponentInput yt-searchbox-input title']").fill("vignesh@gmail.com")

    await newPage.close()

})

test("wait for load/network state", async ({page}) => {
    await page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.getByText("New user? Signup").click()

    await page.waitForLoadState("networkidle") //if we don't give this then it will fail in line-35 - waits for all api requests to load

    const count = await page.locator("//input[@type='checkbox']").count()

    expect(count).toBe(6)
})