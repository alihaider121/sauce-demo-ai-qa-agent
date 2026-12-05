import { test, expect } from '@playwright/test';

test('Verify problem user can successfully enter last name and proceed through checkout', async ({ page }) => {
  test.fail(true, "Known app bug found by AI agent: The site has deliberate defects for problem_user preventing successful checkout information entry and progression to the overview page.");
  await page.goto('/');

  await page.getByTestId('username').fill('problem_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/.*inventory.html/);

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/.*cart.html/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');

  await page.getByTestId('checkout').click();
  await expect(page).toHaveURL(/.*checkout-step-one.html/);

  await page.getByTestId('firstName').fill('Alice');
  await page.getByTestId('lastName').fill('Smith');
  await page.getByTestId('postalCode').fill('90210');

  await expect(page.getByTestId('lastName')).toHaveValue('Smith');

  await page.getByTestId('continue').click();

  await expect(page).toHaveURL(/.*checkout-step-two.html/);
  await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
});