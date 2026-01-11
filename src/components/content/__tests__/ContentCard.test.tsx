import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import ContentCard from '../ContentCard'
import { ContentItem } from '../../../types/content'

const mockContent: ContentItem = {
  id: 'test-1',
  type: 'news',
  title: 'Test Article',
  description: 'This is a test article description',
  imageUrl: 'https://example.com/image.jpg',
  url: 'https://example.com/article',
  source: 'Test Source',
  author: 'Test Author',
  publishedAt: new Date().toISOString(),
}

const createMockStore = () => {
  return configureStore({
    reducer: {
      favorites: (state = { items: [] }) => state,
      content: (state = { feed: [], trending: [], order: [] }) => state,
    },
  })
}

describe('ContentCard', () => {
  it('renders content correctly', () => {
    const store = createMockStore()
    render(
      <Provider store={store}>
        <DndProvider backend={HTML5Backend}>
          <ContentCard content={mockContent} index={0} />
        </DndProvider>
      </Provider>
    )

    expect(screen.getByText('Test Article')).toBeInTheDocument()
    expect(screen.getByText('This is a test article description')).toBeInTheDocument()
    expect(screen.getByText('Test Author')).toBeInTheDocument()
  })

  it('displays correct type badge', () => {
    const store = createMockStore()
    render(
      <Provider store={store}>
        <DndProvider backend={HTML5Backend}>
          <ContentCard content={mockContent} index={0} />
        </DndProvider>
      </Provider>
    )

    expect(screen.getByText('NEWS')).toBeInTheDocument()
  })

  it('renders image when provided', () => {
    const store = createMockStore()
    render(
      <Provider store={store}>
        <DndProvider backend={HTML5Backend}>
          <ContentCard content={mockContent} index={0} />
        </DndProvider>
      </Provider>
    )

    const image = screen.getByAltText('Test Article')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', 'https://example.com/image.jpg')
  })
})
