import { BasePage } from "./BasePage.js"

export class DashboardPage extends BasePage
{
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page)
    {
        super(page)
        this.manageMenu        = this.page.getByText("Manage",{exact:true})
        this.manageCoursesLink = this.page.getByText("Manage Courses",{exact:true})
    }

    async hoverOnManage()
    {
        await this.manageMenu.hover()
    }

    async clickManageCourses()
    {
        await this.manageCoursesLink.click()
    }

    async navigateToManageCourses()
    {
        await this.hoverOnManage()
        await this.clickManageCourses()
    }
}
