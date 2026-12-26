import { test, expect } from '@playwright/test';

test('Continue shopping button in cart returns to inventory maintaining state', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/.*inventory.html/);

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/.*cart.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(1);

  await page.getByTestId('continue-shopping').click();
  await expect(page).toHaveURL(/.*inventory.html/);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/.*cart.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(2);
});