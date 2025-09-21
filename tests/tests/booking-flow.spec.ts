import { test, expect } from '@playwright/test';

test.describe('Trip Planner E2E', () => {
  test('should allow a user to generate an itinerary and simulate a booking', async ({ page }) => {
    // 1. Go to the landing page
    await page.goto('http://localhost:3000');

    // 2. Fill out the quick search form and submit
    await page.fill('#destination', 'Goa, India');
    await page.click('button[type="submit"]');

    // 3. On the wizard page, select preferences
    await page.click('text=Heritage');
    await page.fill('input[type="number"]', '3');
    await page.click('text=Next');
    await page.click('text=History');
    await page.click('text=Next');

    // 4. Generate the itinerary
    await page.click('text=Generate Itinerary');

    // 5. Verify the itinerary page
    await page.waitForURL(/itinerary/);
    await expect(page.locator('h1')).toContainText('Your Trip to Mock Goa, India');

    // 6. Open the booking modal and confirm
    await page.click('text=Book with EMT');
    await page.click('text=Proceed to Payment');

    // This is as far as we can go without a real payment flow
    // In a real test, you would interact with the payment provider
  });
});
