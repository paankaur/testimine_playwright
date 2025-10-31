import { test, expect } from '@playwright/test';

test.describe('Coffee Cart App', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://coffee-cart.app/');
    });

    test('homepage loads', async ({ page }) => {
        await expect(page).toHaveTitle(/coffee/i);
        await expect(page.locator('body')).toBeVisible();
    });

    test('does the page have all nine coffee items', async ({ page }) => {
        const coffeeItems = page.locator('.cup-body');
        await expect(coffeeItems).toHaveCount(9);
    });

    test('adding 3 items to cart triggers a discounted coffee to appear', async ({ page }) => {
        const coffeItems = page.locator('.cup-body');
        await coffeItems.nth(0).click();
        await coffeItems.nth(1).click();
        await coffeItems.nth(2).click();
        await expect(coffeItems).not.toHaveCount(9);
        await expect(coffeItems).toHaveCount(10);
    });

    test('total price is correct when adding and deleting items', async ({ page }) => {
        const coffeItems = page.locator('.cup-body');
        const cartTotal = page.locator('.pay');
        await expect(cartTotal).toContainText('0.00');
        await coffeItems.nth(4).click();
        await expect(cartTotal).not.toContainText('0.00');
        const removeBtn = page.locator('button', { hasText: '-' });
        await cartTotal.hover();
        await removeBtn.click();
        await expect(cartTotal).toContainText('0.00');
    });
});