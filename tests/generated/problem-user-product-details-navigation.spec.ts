import { test, expect } from '@playwright/test';

test('Navigate to product details page from inventory as problem user', async ({ page }) => {
  test.fail(true, "Known app bug found by AI agent: For problem_user, clicking on the Sauce Labs Backpack link unexpectedly navigates to item id=5 instead of id=4 due to a deliberate defect on the site.");
  await page.goto('/');
  await page.getByTestId('username').fill('problem_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/.*inventory\.html/);

  await page.getByTestId('item-4-title-link').click();

  await expect(page).toHaveURL(/.*inventory-item\.html\?id=4/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
  await expect(page.getByTestId('inventory-item-desc')).toHaveText(
    'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.'
  );
  await expect(page.getByTestId('inventory-item-price')).toHaveText('$29.99');
});