import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UiState {
  darkMode: boolean
  sidebarOpen: boolean
  searchQuery: string
  activeSection: 'feed' | 'trending' | 'favorites'
}

// Get initial dark mode preference safely
const getInitialDarkMode = () => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('persist:root')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        const ui = parsed.ui ? JSON.parse(parsed.ui) : null
        if (ui && typeof ui.darkMode === 'boolean') {
          return ui.darkMode
        }
      } catch {
        // Ignore parse errors
      }
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  return false
}

const initialState: UiState = {
  darkMode: getInitialDarkMode(),
  sidebarOpen: true,
  searchQuery: '',
  activeSection: 'feed',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
      document.documentElement.classList.toggle('dark', state.darkMode)
    },
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.darkMode = action.payload
      document.documentElement.classList.toggle('dark', state.darkMode)
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setActiveSection: (state, action: PayloadAction<'feed' | 'trending' | 'favorites'>) => {
      state.activeSection = action.payload
    },
  },
})

export const { toggleDarkMode, setDarkMode, toggleSidebar, setSidebarOpen, setSearchQuery, setActiveSection } = uiSlice.actions
export default uiSlice.reducer
