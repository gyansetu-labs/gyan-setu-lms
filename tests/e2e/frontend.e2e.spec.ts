import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('can load homepage', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Gyan Setu/)
    const heading = page.locator('h1').first()
    await expect(heading).toHaveText('Learn for Life. Prepare for Exams.')
  })
})
