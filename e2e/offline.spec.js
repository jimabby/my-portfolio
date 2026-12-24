import { expect, test } from '@playwright/test';

test('an offline visit can retry the original URL and leaves other caches alone', async ({
  context,
  page,
}) => {
  // Start outside the app so we can seed caches before the worker activates.
  await page.goto('/offline');
  await page.evaluate(async () => {
    localStorage.setItem('theme', 'dark');
    const other = await caches.open('another-app');
    await other.put('/blog', new Response('Unrelated cached page'));
    await caches.open('portfolio-stale');
    await navigator.serviceWorker.register('/sw.js');
  });
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  const keys = await page.evaluate(() => caches.keys());
  expect(keys).toContain('another-app');
  expect(keys).not.toContain('portfolio-stale');

  await context.setOffline(true);
  await page.goto('/blog');
  await expect(page.getByRole('heading', { name: "You're offline" })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await context.setOffline(false);
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page).toHaveTitle(/Blog/);
});
