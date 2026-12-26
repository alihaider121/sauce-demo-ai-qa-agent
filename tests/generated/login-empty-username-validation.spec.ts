import { test, expect } from '@playwright/test';

test('Login with empty username displays required error', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  const errorMessage = page.getByTestId('error');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText('Epic sadface: Username is required');
  await expect(page).toHaveURL('/');
});