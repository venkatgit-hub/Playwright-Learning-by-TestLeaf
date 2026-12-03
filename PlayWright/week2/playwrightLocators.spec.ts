import { test,} from "@playwright/test";

test('practice playwright locators',async ({page}) => {
    
    await page.goto('https://parabank.parasoft.com/parabank/index.htm')
    //. Click on "Forgot login info?" using getByRole() locator
    await page.getByRole('link',{name:'Forgot login info'}).click()
    // Click on the ParaBank logo using  getByAltText() 
    await page.getByAltText('ParaBank').click()
    //Click on "Locations" using getByText() locator
    await page.getByText('Locations',).first().click()
    //Click on the Search icon in the navigated page using getByRole() 
    await page.getByRole('button').nth(1).click()
    // Click on the Search textbox using relative attribute xpath
    await page.locator('//input[@name="search"]').fill('Chennai')
})