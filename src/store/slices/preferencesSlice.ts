import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Category = 'technology' | 'sports' | 'finance' | 'entertainment' | 'science' | 'health'

interface PreferencesState {
  categories: Category[]
  language: string
}

const initialState: PreferencesState = {
  categories: ['technology', 'entertainment'],
  language: 'en',
}

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload
    },
    toggleCategory: (state, action: PayloadAction<Category>) => {
      const index = state.categories.indexOf(action.payload)
      if (index > -1) {
        state.categories.splice(index, 1)
      } else {
        state.categories.push(action.payload)
      }
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload
    },
  },
})

export const { setCategories, toggleCategory, setLanguage } = preferencesSlice.actions
export default preferencesSlice.reducer
