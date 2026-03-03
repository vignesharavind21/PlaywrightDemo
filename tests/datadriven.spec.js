const {test, expect} = require('@playwright/test')
const testdata = JSON.parse(JSON.stringify(require('../datadriven-testdata.json')))

test.describe("Data driver login test", async () => {
    for (const data of testdata)
    {
        test.describe(`Login with users function ${data.id} `, async () =>
        {
            test("Read json data", async ({page}) => {

            await page.goto("https://freelance-learn-automation.vercel.app/login")

            await page.locator("//input[@id='email1']").fill(data.username)
            // below all works
            // await page.locator("//input[@id='email1']").fill(testdata.address.area)
            // await page.locator("//input[@id='email1']").fill(testdata.country[0])

            await page.locator("//input[@id='password1']").fill(data.password)

            // await page.pause()
})
        })
    }
})