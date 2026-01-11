import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { ContentItem } from '../../types/content'

interface ContentState {
  feed: ContentItem[]
  trending: ContentItem[]
  order: string[] // Array of content IDs in user's preferred order
}

const initialState: ContentState = {
  feed: [],
  trending: [],
  order: [],
}

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    setFeed: (state, action: PayloadAction<ContentItem[]>) => {
      state.feed = action.payload
      state.order = action.payload.map(item => item.id)
    },
    appendFeed: (state, action: PayloadAction<ContentItem[]>) => {
      const newItems = action.payload.filter(
        item => !state.feed.some(existing => existing.id === item.id)
      )
      state.feed = [...state.feed, ...newItems]
      state.order = [...state.order, ...newItems.map(item => item.id)]
    },
    setTrending: (state, action: PayloadAction<ContentItem[]>) => {
      state.trending = action.payload
    },
    reorderContent: (state, action: PayloadAction<{ dragIndex: number; hoverIndex: number }>) => {
      const { dragIndex, hoverIndex } = action.payload
      const newOrder = [...state.order]
      const [removed] = newOrder.splice(dragIndex, 1)
      newOrder.splice(hoverIndex, 0, removed)
      state.order = newOrder
      
      // Reorder feed items to match
      const reorderedFeed = [...state.feed]
      const [removedItem] = reorderedFeed.splice(dragIndex, 1)
      reorderedFeed.splice(hoverIndex, 0, removedItem)
      state.feed = reorderedFeed
    },
    clearContent: (state) => {
      state.feed = []
      state.trending = []
      state.order = []
    },
  },
})

export const { setFeed, appendFeed, setTrending, reorderContent, clearContent } = contentSlice.actions
export default contentSlice.reducer
