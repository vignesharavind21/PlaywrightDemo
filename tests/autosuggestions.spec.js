const {test, expect} = require('@playwright/test')

test("test one", async ({page}) => {
    await page.goto("https://www.bing.com/")

    await page.getByRole("combobox").fill("playwright")

    await page.keyboard.press("Space")

    await page.waitForSelector("//li[@role='option']")

    await page.waitForTimeout(2000)

    await page.keyboard.press("ArrowDown")

    await page.keyboard.press("ArrowDown")

    await page.keyboard.press("ArrowDown")

    await page.keyboard.press("Enter")

    await page.waitForTimeout(2000)
})


test.only("test two", async ({page}) => {
    await page.goto("https://www.bing.com/")

    await page.getByRole("combobox").fill("playwright")

    await page.keyboard.press("Space")

    await page.waitForSelector("//li[@role='option']")

    // await page.waitForTimeout(2000)

    const elementlist = await page.$$("//li[@role='option']")

    for (let i=0; i<elementlist.length; i++)
    {
        const text = await elementlist[i].textContent()

        if (text.includes('playwright documentation'))
        {
            await elementlist[i].click()
            break
        }
    }

    // await page.waitForTimeout(2000)
})