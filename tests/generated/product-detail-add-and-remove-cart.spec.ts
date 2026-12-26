import { test, expect } from '@playwright/test';

test('Add and remove product directly from the product detail page', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/inventory\.html/);

  await page.getByTestId('item-4-title-link').click();
  await expect(page).toHaveURL(/inventory-item\.html\?id=4/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');

  await page.getByTestId('add-to-cart').click();

  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await expect(page.getByTestId('remove')).toBeVisible();
  await expect(page.getByTestId('remove')).toHaveText('Remove');

  await page.getByTestId('remove').click();

  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  await expect(page.getByTestId('add-to-cart')).toBeVisible();
  await expect(page.getByTestId('add-to-cart')).toHaveText('Add to cart');
});