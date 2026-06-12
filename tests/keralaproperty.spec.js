import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.keralaproperty.com/');
  await page.getByRole('heading', { name: 'keralaproperty.com' }).locator('span').click();
  await page.locator('div').filter({ hasText: 'Make offer Your offer must be' }).nth(4).click();
  await page.goto('https://keralaproperty.in/');
  await expect(page.getByRole('link', { name: 'Login / Signup' })).toBeVisible();
  await page.getByRole('link', { name: 'Login / Signup' }).click();
  await expect(page.locator('body')).toContainText('Are you a Registered User ? User Login');
  await page.locator('#ulogin').click();
  await page.locator('#ulogin').fill('rugma@gmail.com');
  await page.locator('#upass').dblclick();
  await page.locator('#upass').fill('123456');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Add Property' }).click();
  await page.locator('#proptype').selectOption('rent');
  await page.locator('#listtype').selectOption('featured');
  await page.locator('#proplabel').dblclick();
  await page.locator('#proplabel').fill('avc');
  await page.locator('#propcategory').selectOption('23');
  await page.locator('#propcost').dblclick();
  await page.locator('#propcost').fill('12345677');
  await page.locator('#propbeds').click();
  await page.locator('#propbeds').fill('1');
  await page.locator('#propbaths').click();
  await page.locator('#propbaths').fill('1');
  await page.locator('#district').selectOption('3');
});