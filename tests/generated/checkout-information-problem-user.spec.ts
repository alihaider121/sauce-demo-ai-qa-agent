import { test, expect } from '@playwright/test';

test('Complete checkout step one as problem user', async ({ page }) => {
  test.fail(true, "Known app bug found by AI agent: For problem_user, the checkout information form does not accept the last name, preventing progression to checkout step two.");
  await page.goto('/');

  await page.getByTestId('username').fill('problem_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/.*inventory.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/.*cart.html/);
  await expect(page.getByTestId('title')).toHaveText('Your Cart');
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');

  await page.getByTestId('checkout').click();
  await expect(page).toHaveURL(/.*checkout-step-one.html/);
  await expect(page.getByTestId('title')).toHaveText('Checkout: Your Information');

  await page.getByTestId('firstName').fill('Jane');
  await page.getByTestId('lastName').fill('Doe');
  await page.getByTestId('postalCode').fill('12345');

  await page.getByTestId('continue').click();
  await expect(page).toHaveURL(/.*checkout-step-two.html/);
  await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
});