import { test, expect } from '@playwright/test';

test('load Google and verify search input', async ({ page }) => {
	// Navigate to Google and wait for full load
	await page.goto('https://www.google.com', { waitUntil: 'load' });

	// Try to accept consent dialog if it appears (may vary by region)
	const consentButton = page.locator('button', { hasText: /I agree|Agree|Accept|OK|Yes/ });
	if (await consentButton.count() > 0) {
		await consentButton.first().click();
	}

	// Verify the search input is visible and title contains Google
	await expect(page.locator('input[name="q"]')).toBeVisible({ timeout: 10000 });
	await expect(page).toHaveTitle(/Google/);
});
