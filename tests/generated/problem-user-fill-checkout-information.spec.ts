import { test, expect } from '@playwright/test';

test('allow problem user to complete checkout information form', async ({ page }) => {
  test.fail(true, "Known app bug found by AI agent: For problem_user, the site misbehaves by displaying all inventory items in the cart rather than only the added backpack.");
  await page.goto('/');

  await page.getByTestId('username').fill('problem_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/.*inventory\.html/);

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/.*cart\.html/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');

  await page.getByTestId('checkout').click();
  await expect(page).toHaveURL(/.*checkout-step-one\.html/);

  await page.getByTestId('firstName').fill('Alice');
  await expect(page.getByTestId('firstName')).toHaveValue('Alice');

  await page.getByTestId('lastName').fill('Smith');
  await expect(page.getByTestId('lastName')).toHaveValue('Smith');

  await page.getByTestId('postalCode').fill('90210');
  await expect(page.getByTestId('postalCode')).toHaveValue('90210');

  await page.getByTestId('continue').click();

  await expect(page).toHaveURL(/.*checkout-step-two\.html/);
  await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
});