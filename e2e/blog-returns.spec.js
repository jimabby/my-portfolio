import { expect, test } from '@playwright/test';

// Native #fragment navigation can clear history.state in a real browser.
// Check both return links after jumping to a section and changing language.
test('a filtered blog survives article navigation, a TOC jump and a locale switch', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const index = '/blog?category=Travel&tags=Photography&q=Park+Hyatt';
  await page.goto(index);
  await page.locator('.blog__card-link[href="/blog/park-hyatt-ningbo"]').click();
  await expect(page).toHaveURL(/\/blog\/park-hyatt-ningbo$/);
  await page.locator('.blog__toc a[href="#red"]').press('Enter');
  await expect(page).toHaveURL(/#red$/);
  await expect(page.locator('#red h2')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.blog__toc :focus')).toHaveCount(0);
  await page.locator('.lang-switcher__toggle').click();
  await page.getByRole('option', { name: '简体中文' }).click();
  await expect(page).toHaveURL(/\/zh-Hans\/blog\/park-hyatt-ningbo#red$/);

  const back = page.getByRole('link', { name: /返回博客/ });
  await expect(back).toHaveCount(2);
  await expect(back.first()).toHaveAttribute('href', '/zh-Hans' + index);
  await expect(back.last()).toHaveAttribute('href', '/zh-Hans' + index);
  await page.locator('.blog__prevnext-link--prev').click();
  await expect(page).toHaveURL(/\/zh-Hans\/blog\/ritz-carlton-nanjing$/);
  await back.last().click();
  await expect(page).toHaveURL('/zh-Hans' + index);
  await expect(page.locator('.blog__search')).toHaveValue('Park Hyatt');
  await expect(page.locator('.blog__card')).toHaveCount(1);
});

test('back to top and keyboard skip keep the original work filters', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const index = '/work?q=hermes';
  await page.goto(index);
  await page.locator('.workindex__link[href="/blog/hermes"]').click();
  await page.locator('.blog__toc a').last().click();
  await page.locator('.scrollup.show-scroll').click();
  await expect(page).toHaveURL(/#top$/);
  const back = page.locator('.blog__back-button').first();
  await expect(back).toHaveAttribute('href', index);
  await page.locator('.skip-link').press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator('main')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(back).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(index);
});

for (const [url, slug] of [['/work/?q=hermes', 'hermes'], ['/work?q=housed', 'housed-redesign']]) {
  test(`${slug} returns to filtered work when opened from work`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const index = url.replace('/work/', '/work');
    await page.goto(url);
    await page.locator(`.workindex__link[href="/blog/${slug}"]`).click();
    await page.locator('.blog__toc a').first().click();
    await expect(page).toHaveURL(/#.+$/);
    const back = page.getByRole('link', { name: /Back to work/ });
    await expect(back).toHaveCount(2);
    await expect(back.first()).toHaveAttribute('href', index);
    await expect(back.last()).toHaveAttribute('href', index);
    await back.first().click();
    await expect(page).toHaveURL(index);
  });
}
