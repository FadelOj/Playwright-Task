import { test, expect } from '@playwright/test';

test('click trial button', async ({ page }) => {
  await page.goto('https://www.shortpoint.com/');
  await page.locator('[data-test-id="trial-btn"]').first().click();
  await expect(page).toHaveURL('https://www.shortpoint.com/trial');

});

test('hover over Pricing button', async ({ page }) => {
  await page.goto('https://www.shortpoint.com/');
  await page.locator('#header').getByRole('link', { name: 'Pricing' }).hover();
await page.waitForTimeout(500); // wait for animation
await expect(page.getByRole('link', { name: 'Product Pricing' })).toBeVisible();
});




test('click Schedule Demo button', async ({ page }) => {
  await page.goto('https://www.shortpoint.com/');
  await page.locator('.btn.btn-secondary.btn-lg').first().click();
  await expect(page.getByRole('heading', { name: 'Pick a Date & Schedule a Demo with our Team' })).toBeVisible();


});

test('click Theme Builder button', async ({ page }) => {
  await page.goto('https://www.shortpoint.com/');
  await page.locator('[data-test-id="second-feature-btn"]').first().click();
  await expect(
  page.locator('img[src="https://cdn.prod.website-files.com/609271b0da3e568608217f2c/63ceacd2410b8c6c2871c6c8_ezgif.com-gif-maker.webp"]')
).toBeVisible();


});


test('check Trial Page', async ({ page }) => {
  await page.goto('https://www.shortpoint.com/trial');
  const firstNameField = page.locator('[data-test="firstname"]');
  const lastNameField = page.locator('[data-test="lastname"]');
  const emailField = page.locator('[data-test="email"]');
  const phoneNumber = page.locator('[data-test="phone-number"]');

    await firstNameField.fill('John');
    await lastNameField.fill('Doe');    
    await emailField.fill('fadel@shortpoint.com');
    await phoneNumber.fill('2025550123');
    await page.locator('[data-test="environment"]').selectOption('Microsoft 365 / SharePoint Online');

    await page.locator('[data-test="submit-btn"]').click({ force: true });
    await page.waitForTimeout(3000);
    await expect(page).toHaveURL('https://www.shortpoint.com/login');

});
