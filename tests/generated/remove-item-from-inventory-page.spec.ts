import { test, expect } from '@playwright/test';

test('remove item directly from inventory page toggles button and removes cart badge', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/.*inventory.html/);

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
  await expect(page.getByTestId('remove-sauce-labs-backpack')).toHaveText('Remove');

  await page.getByTestId('remove-sauce-labs-backpack').click();

  await expect(page.getByTestId('add-to-cart-sauce-labs-backpack')).toBeVisible();
  await expect(page.getByTestId('add-to-cart-sauce-labs-backpack')).toHaveText('Add to cart');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
});