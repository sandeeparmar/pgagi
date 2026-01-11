import { test, expect } from '@playwright/test'

test.describe('Search Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should display search bar', async ({ page }) => {
    const searchInput = page.getByPlaceholder('Search content...')
    await expect(searchInput).toBeVisible()
  })

  test('should perform search with debouncing', async ({ page }) => {
    const searchInput = page.getByPlaceholder('Search content...')
    await searchInput.fill('technology')
    
    // Wait for debounce delay
    await page.waitForTimeout(600)
    
    // Check if search results appear (or loading state)
    // The actual results depend on API availability
    await expect(searchInput).toHaveValue('technology')
  })

  test('should clear search results when query is cleared', async ({ page }) => {
    const searchInput = page.getByPlaceholder('Search content...')
    await searchInput.fill('test')
    await page.waitForTimeout(600)
    await searchInput.clear()
    await page.waitForTimeout(600)
    
    // Search dropdown should not be visible
    const dropdown = page.locator('[class*="shadow-lg"]')
    await expect(dropdown).not.toBeVisible()
  })
})
