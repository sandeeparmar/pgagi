import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { login } from '../store/slices/authSlice'
import { updateProfile } from '../store/slices/userSlice'
import { LogIn, Mail, Lock } from 'lucide-react'
import { motion } from 'framer-motion'

const Login = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isAuthenticated, user: authUser } = useAppSelector((state) => state.auth)
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      // Update user profile when authenticated
      if (authUser) {
        dispatch(updateProfile({ name: authUser.name, email: authUser.email }))
      }
      navigate('/')
    }
  }, [isAuthenticated, authUser, navigate, dispatch])

  if (isAuthenticated) {
    return null
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      return
    }

    dispatch(login({ email: formData.email, password: formData.password }))
  }

  // Check login result after state update
  useEffect(() => {
    if (!isAuthenticated && formData.email && formData.password) {
      // Small delay to allow state to update
      const timer = setTimeout(() => {
        if (!isAuthenticated) {
          setError('Invalid email or password')
        }
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [isAuthenticated, formData.email, formData.password])

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-[#181818] rounded-lg p-8 shadow-2xl border border-[#282828]">
          <div className="flex items-center justify-center mb-8">
            <img 
              src="/logo.png" 
              alt="ContentSphere" 
              className="w-16 h-16 object-contain mr-3"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <h1 className="text-3xl font-bold text-white">ContentSphere</h1>
          </div>

          <h2 className="text-2xl font-bold text-white mb-2 text-center">Welcome back</h2>
          <p className="text-[#b3b3b3] text-center mb-8">Sign in to continue</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-[#121212] border border-[#282828] rounded-lg text-white placeholder-[#b3b3b3] focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-[#121212] border border-[#282828] rounded-lg text-white placeholder-[#b3b3b3] focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1DB954] hover:bg-[#1ed760] text-white font-bold py-3 rounded-full transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Sign in
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#b3b3b3]">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#1DB954] hover:text-[#1ed760] font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
