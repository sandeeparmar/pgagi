import { describe, it, expect } from 'vitest'
import favoritesReducer, { addFavorite, removeFavorite, toggleFavorite, clearFavorites } from '../favoritesSlice'
import { ContentItem } from '../../../types/content'

const mockContent: ContentItem = {
  id: 'test-1',
  type: 'news',
  title: 'Test Article',
  description: 'Test description',
}

describe('favoritesSlice', () => {
  const initialState = {
    items: [],
  }

  it('should return initial state', () => {
    expect(favoritesReducer(undefined, { type: 'unknown' })).toEqual(initialState)
  })

  it('should add favorite', () => {
    const action = addFavorite(mockContent)
    const state = favoritesReducer(initialState, action)
    expect(state.items).toHaveLength(1)
    expect(state.items[0]).toEqual(mockContent)
  })

  it('should not add duplicate favorite', () => {
    const stateWithItem = favoritesReducer(initialState, addFavorite(mockContent))
    const state = favoritesReducer(stateWithItem, addFavorite(mockContent))
    expect(state.items).toHaveLength(1)
  })

  it('should remove favorite', () => {
    const stateWithItem = favoritesReducer(initialState, addFavorite(mockContent))
    const state = favoritesReducer(stateWithItem, removeFavorite('test-1'))
    expect(state.items).toHaveLength(0)
  })

  it('should toggle favorite on', () => {
    const action = toggleFavorite(mockContent)
    const state = favoritesReducer(initialState, action)
    expect(state.items).toHaveLength(1)
  })

  it('should toggle favorite off', () => {
    const stateWithItem = favoritesReducer(initialState, addFavorite(mockContent))
    const state = favoritesReducer(stateWithItem, toggleFavorite(mockContent))
    expect(state.items).toHaveLength(0)
  })

  it('should clear all favorites', () => {
    const stateWithItems = favoritesReducer(
      initialState,
      addFavorite(mockContent)
    )
    const state = favoritesReducer(stateWithItems, clearFavorites())
    expect(state.items).toHaveLength(0)
  })
})
