import { describe, it, expect } from 'vitest'
import preferencesReducer, { setCategories, toggleCategory, setLanguage } from '../preferencesSlice'
import { Category } from '../preferencesSlice'

describe('preferencesSlice', () => {
  const initialState = {
    categories: ['technology', 'entertainment'] as Category[],
    language: 'en',
  }

  it('should return initial state', () => {
    expect(preferencesReducer(undefined, { type: 'unknown' })).toEqual(initialState)
  })

  it('should set categories', () => {
    const newCategories: Category[] = ['sports', 'finance']
    const action = setCategories(newCategories)
    const state = preferencesReducer(initialState, action)
    expect(state.categories).toEqual(newCategories)
  })

  it('should toggle category on', () => {
    const action = toggleCategory('sports')
    const state = preferencesReducer(initialState, action)
    expect(state.categories).toContain('sports')
    expect(state.categories.length).toBe(3)
  })

  it('should toggle category off', () => {
    const action = toggleCategory('technology')
    const state = preferencesReducer(initialState, action)
    expect(state.categories).not.toContain('technology')
    expect(state.categories.length).toBe(1)
  })

  it('should set language', () => {
    const action = setLanguage('es')
    const state = preferencesReducer(initialState, action)
    expect(state.language).toBe('es')
  })
})
