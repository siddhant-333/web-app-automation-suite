import { test, expect } from '@playwright/test';

test('homepage loads and shows Automation Exercise', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Automation Exercise/);
  await expect(page.getByRole('link', { name: /Products/i })).toBeVisible();
});