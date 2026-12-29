import {test,expect} from '@playwright/test';
test('main application opens built experiment',async({page,context})=>{
 await context.route('**/*',route=>new URL(route.request().url()).origin==='http://127.0.0.1:4173'?route.continue():route.abort());
 const response=await page.goto('/',{waitUntil:'domcontentloaded'});expect(response?.ok()).toBeTruthy();
 const link=page.locator('#jarvisLabEntry');await expect(link).toBeVisible();
 await expect(link).toHaveAttribute('href','./lab-public/audio-lab/index.html');
 const opened=page.waitForEvent('popup');await link.click();const popup=await opened;
 await expect(popup.getByRole('heading',{name:'音響ラボ'})).toBeVisible();await expect(popup.locator('#play')).toBeEnabled();
 await expect(link).toBeVisible();
});
