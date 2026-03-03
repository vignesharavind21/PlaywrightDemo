const {expect} = require('@playwright/test')

class HomePage
{
    constructor(page)
    {
        this.page=page
        this.mangeoption="//div[@class='nav-menu-item-manage']"
        this.menu="//img[@alt='menu']"
        this.logoutOption="//button[text()='Sign out']"
    }

    async verifymanageoption()
    {
        await expect(this.page.locator(this.mangeoption)).toBeVisible()
    }

    async logoutFromApplication(page)
    {
        await this.page.click(this.menu)
        await this.page.click(this.logoutOption)
    }
}

module.exports = HomePage;