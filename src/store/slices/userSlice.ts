import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UserState {
  name: string
  email: string
  avatar?: string
  bio?: string
  joinDate: string
  totalFavorites: number
  totalViews: number
}

const initialState: UserState = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  bio: 'Content enthusiast and news reader',
  joinDate: new Date().toISOString(),
  totalFavorites: 0,
  totalViews: 0,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile: (state, action: PayloadAction<Partial<UserState>>) => {
      return { ...state, ...action.payload }
    },
    setName: (state, action: PayloadAction<string>) => {
      state.name = action.payload
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload
    },
    setBio: (state, action: PayloadAction<string>) => {
      state.bio = action.payload
    },
    setAvatar: (state, action: PayloadAction<string>) => {
      state.avatar = action.payload
    },
    incrementViews: (state) => {
      state.totalViews += 1
    },
    updateFavoritesCount: (state, action: PayloadAction<number>) => {
      state.totalFavorites = action.payload
    },
  },
})

export const {
  updateProfile,
  setName,
  setEmail,
  setBio,
  setAvatar,
  incrementViews,
  updateFavoritesCount,
} = userSlice.actions
export default userSlice.reducer
