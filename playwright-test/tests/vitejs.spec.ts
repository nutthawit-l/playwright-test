import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await expect(page.locator('#docs')).toContainText('Documentation');
  await page.getByRole('heading', { name: 'Connect with us' }).click();
  await expect(page.locator('#social')).toContainText('Connect with us');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Learn more' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('button', { name: 'Search Ctrl K' }).click();
  await page1.getByRole('searchbox', { name: 'Search' }).fill('useEff');
  await page1.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
  await page1.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
  await page1.getByRole('searchbox', { name: 'Search' }).press('ArrowDown');
  await page1.getByRole('searchbox', { name: 'Search' }).press('ArrowUp');
  await page1.getByRole('searchbox', { name: 'Search' }).press('Enter');
  await expect(page1.getByRole('heading', { name: 'useEffect', exact: true })).toBeVisible();
});