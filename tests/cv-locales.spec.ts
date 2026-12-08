import {test,expect} from '@playwright/test';

test('PDF typography, experience actions and metric spacing match their surfaces',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/en/cv');await page.locator('html[data-cv-controls-ready]').waitFor();
 await expect(page.locator('[data-pdf-download]')).toHaveCount(1);const row=page.locator('.cv-actions--experience');const job=page.locator('.cv-job').last();await expect(job).toContainText('Audiomania');
 expect((await row.boundingBox())!.y).toBeGreaterThan((await job.boundingBox())!.y+(await job.boundingBox())!.height);
 await page.locator('[data-pdf-download]').first().click();await expect(page.locator('[data-pdf-format] .morph-label__base:visible').first()).toHaveCSS('font-family',page.viewportSize()!.width<=640?/LINE Seed JP/:/Joyride Outline/);
 await page.goto('/en');await page.evaluate(()=>document.fonts.ready);const mobile=page.viewportSize()!.width<=640;const metric=page.locator(mobile?'.theme-metric--mobile':'.theme-metric--desktop');
 const geometry=await metric.evaluate(el=>{const a=el.querySelector('strong')!.getBoundingClientRect(),b=el.querySelector('p')!.getBoundingClientRect();return {gap:b.y-a.bottom,line:getComputedStyle(el.querySelector('strong')!).lineHeight};});expect(geometry.gap).toBeCloseTo(0,0);expect(geometry.line).toBe(mobile?'86px':'56px');
});

test('mobile PDF action rows have full-width buttons in both themes and languages',async({page})=>{
 await page.setViewportSize({width:390,height:900});
 for(const lang of ['en','ru'])for(const theme of ['dark','light']){
  await page.goto(`/${lang}/cv?theme=${theme}&view=pdf-mobile`);await page.evaluate(()=>document.fonts.ready);await expect(page.locator('[data-pdf-download]')).toHaveCount(0);
  for(const row of await page.locator('.cv-actions').all()){const parent=await row.boundingBox();expect(await row.locator('.cv-action').count()).toBe(2);for(const button of await row.locator('.cv-action').all()){const rect=await button.boundingBox();expect(rect!.x).toBeCloseTo(parent!.x,1);expect(rect!.width).toBeCloseTo(parent!.width,1);}}
 }
});
