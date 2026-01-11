import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  isAuthenticated: boolean
  user: {
    email: string
    name: string
    password?: string
  } | null
  users: Array<{
    email: string
    name: string
    password: string
  }>
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  users: [], // Store registered users
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register: (state, action: PayloadAction<{ email: string; name: string; password: string }>) => {
      const { email, name, password } = action.payload
      // Check if user already exists
      const existingUser = state.users.find((u) => u.email === email)
      if (!existingUser) {
        state.users.push({ email, name, password })
        state.user = { email, name }
        state.isAuthenticated = true
      }
    },
    login: (state, action: PayloadAction<{ email: string; password: string }>) => {
      const { email, password } = action.payload
      const user = state.users.find((u) => u.email === email && u.password === password)
      if (user) {
        state.user = { email: user.email, name: user.name }
        state.isAuthenticated = true
      }
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
    },
    setUser: (state, action: PayloadAction<{ email: string; name: string }>) => {
      state.user = action.payload
      state.isAuthenticated = true
    },
  },
})

export const { register, login, logout, setUser } = authSlice.actions
export default authSlice.reducer
