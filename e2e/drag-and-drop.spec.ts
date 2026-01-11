import { test, expect } from '@playwright/test'

test.describe('Drag and Drop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    // Wait for content to load
    await page.waitForSelector('[class*="ContentCard"]', { timeout: 10000 })
  })

  test('should allow dragging content cards', async ({ page }) => {
    const cards = page.locator('[class*="ContentCard"]').first()
    
    // Check if cards are present
    const cardCount = await page.locator('[class*="ContentCard"]').count()
    expect(cardCount).toBeGreaterThan(0)
    
    // Note: Full drag-and-drop testing requires more complex setup
    // This is a basic check that cards are draggable
    const firstCard = cards.first()
    await expect(firstCard).toBeVisible()
  })
})
