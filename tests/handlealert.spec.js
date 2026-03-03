const {test, expect} = require('@playwright/test')
const { TIMEOUT } = require('node:dns')

test("Handle Alert", async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog', async (dialogalert) => {

        expect(dialogalert.type()).toContain("alert")

        expect(dialogalert.message()).toContain("I am a JS Alert")

        await dialogalert.accept()

    })

    await page.locator("//button[text()='Click for JS Alert']").click()
})

test("Handle Confirm Box", async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog', async (dialogwindow) => {

        expect(dialogwindow.type()).toContain("confirm")

        expect(dialogwindow.message()).toContain("I am a JS Confirm")

        await dialogwindow.dismiss()

    })

    await page.locator("//button[text()='Click for JS Confirm']").click()
})

test("Handle Prompt Box", async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on('dialog', async (dialogwindow) => {

        expect(dialogwindow.type()).toContain("prompt")

        expect(dialogwindow.message()).toContain("I am a JS prompt")

        await dialogwindow.accept("Hello")

    })

    await page.locator("//button[text()='Click for JS Prompt']").click()

    await page.waitForTimeout(3000)
})