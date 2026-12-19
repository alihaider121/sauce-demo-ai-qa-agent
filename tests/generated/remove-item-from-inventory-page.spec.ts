import { test, expect } from '@playwright/test';

test('Remove an added item directly from the inventory page', async ({ page }) => {
  await page.goto('/');

  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/.*inventory\.html/);

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

  const removeButton = page.getByTestId('remove-sauce-labs-backpack');
  await expect(removeButton).toBeVisible();
  await expect(removeButton).toHaveText('Remove');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await removeButton.click();

  const addButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
  await expect(addButton).toBeVisible();
  await expect(addButton).toHaveText('Add to cart');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
});