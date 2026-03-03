const {test, expect }= require('@playwright/test')

test('Page title', async ({page}) => {
    await page.goto("https://www.playwright.dev/")

    const pagetitle = await page.title()

    await expect(pagetitle).toContain("Playwright")
})

test('Get started page', async ({page}) => {
    await page.goto("https://www.playwright.dev/")

    await page.locator("//a[text()='Get started']").click()

    await expect(page.locator("//a[text()='Installation']")).toBeVisible()
})