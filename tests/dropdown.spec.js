const {test, expect} = require ('@playwright/test')
const { log } = require('console')

test("dropdown test", async ({page}) => {

    // page.goto("https://freelance-learn-automation.vercel.app/signup")
    await page.goto("https://practice.expandtesting.com/dropdown")

    await page.locator("#country").selectOption({label:"Algeria"})

    await page.waitForTimeout(2000)

    await page.locator("#country").selectOption({value:"AW"})

    await page.waitForTimeout(2000)

    await page.locator("#country").selectOption({index:20})

    const value = await page.locator("#country").textContent()

    // console.log(value);

    await expect(value.includes("India")).toBeTruthy()

    await page.waitForTimeout(3000)

    let country = await page.$("#country")

    let allElements = await country.$$("option")

    let ddstatus = false

    for (let i=0; i<allElements.length;i++)
    {
        let element = allElements[i]

        let value = await element.textContent()

        if (value.includes("India"))
        {
            ddstatus=true
            break
        }

        console.log("value from dropdown: "+ value)
    }

    await expect(ddstatus).toBeTruthy()

    // for multiple select options in dropdown
    // await page.locator("country").selectOption(['Algeria', 'Bulgaria'])


})