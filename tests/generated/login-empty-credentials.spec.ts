import { test, expect } from '@playwright/test';

test('Validate error message when attempting to log in with empty credentials', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('login-button').click();

  const errorBanner = page.getByTestId('error');
  await expect(errorBanner).toBeVisible();
  await expect(errorBanner).toHaveText('Epic sadface: Username is required');
});