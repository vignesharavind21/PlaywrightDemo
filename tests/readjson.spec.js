const {test, expect} = require('@playwright/test')
const testdata = JSON.parse(JSON.stringify(require('../testdata.json')))

test("Read json data", async ({page}) => {

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.locator("//input[@id='email1']").fill(testdata.username)
    // below all works
    // await page.locator("//input[@id='email1']").fill(testdata.address.area)
    // await page.locator("//input[@id='email1']").fill(testdata.country[0])

    await page.locator("//input[@id='password1']").fill(testdata.password)

    await page.pause()

})