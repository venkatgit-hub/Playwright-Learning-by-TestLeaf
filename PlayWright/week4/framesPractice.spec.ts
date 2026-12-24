import {test,expect} from '@playwright/test';


test("practice Frames in DOM", async({page})=>{
    await page.goto('https://leafground.com/frame.xhtml');
    let frm1=page.frameLocator('iframe[src="default.xhtml"]');
    await frm1.getByRole('button',{name:'Click Me'}).click();
    await expect(frm1.getByText('Hurray! You Clicked Me.')).toContainText('Hurray! You Clicked Me.');
    let totalFrames:number= page.frames.length;
    console.log(totalFrames);
    let nfrm=page.frameLocator('iframe[src="page.xhtml"]').frameLocator('iframe[src="framebutton.xhtml"]');
    await nfrm.getByRole('button',{name:'Click Me'}).click();
    await expect(frm1.getByText('Hurray! You Clicked Me.')).toContainText('Hurray! You Clicked Me.');
})