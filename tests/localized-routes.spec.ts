import {test, expect} from '@playwright/test';

for (const lang of ['ru', 'en'] as const) {
  const other = lang === 'ru' ? 'en' : 'ru';
  test(`${lang} URL selects the rendered language and keeps CV navigation in that language`, async ({browser, baseURL}) => {
    const context = await browser.newContext({baseURL, locale: other, javaScriptEnabled: false});
    await context.addCookies([{name: 'portfolio-language', value: other, url: baseURL!}]);
    const page = await context.newPage();
    await page.goto(`/${lang}?lang=${other}`);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator(`[data-locale="${other}"]`)).toHaveCount(0);
    await expect(page.locator(`.focus__body [data-locale="${lang}"]`)).toBeVisible();
    await expect(page.locator('[data-language-toggle], [data-language-overlay]')).toHaveCount(0);
    await page.locator('[data-cv-link]').click();
    await expect(page).toHaveURL(new RegExp(`/${lang}/cv$`));
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('[data-language-toggle], [data-language-overlay]')).toHaveCount(0);
    await expect(page.locator('noscript')).not.toContainText('English');
    await page.locator('.cv-profile [data-portfolio-link]').click();
    await expect(page).toHaveURL(new RegExp(`/${lang}$`));
    await context.close();
  });
}

test('old shared links redirect without losing theme or section', async ({page, request}) => {
  for (const [url, destination] of [['/?lang=ru', '/ru'], ['/cv/?lang=en&theme=light', '/en/cv?theme=light']]) {
    const response = await request.get(url, {maxRedirects: 0});
    expect(response.status()).toBe(302);
    expect(response.headers().location).toBe(destination);
  }
  const negotiated = await request.get('/', {maxRedirects: 0, headers: {'Accept-Language': 'en;q=0.2,ru;q=0.9'}});
  expect(negotiated.headers().location).toBe('/ru');
  expect((await request.get('/fr')).status()).toBe(404);
  await page.goto('/?lang=ru#focus');
  await expect(page).toHaveURL(/\/ru#focus$/);
});
