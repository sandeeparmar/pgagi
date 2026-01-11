import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { register } from '../store/slices/authSlice'
import { updateProfile } from '../store/slices/userSlice'
import { UserPlus, Mail, Lock, User } from 'lucide-react'
import { motion } from 'framer-motion'

const Register = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isAuthenticated } = useAppSelector((state) => state.auth)
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  })
  const [error, setError] = useState('')

  // Redirect if already authenticated
  if (isAuthenticated) {
    navigate('/')
    return null
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    dispatch(register({ 
      email: formData.email, 
      name: formData.name, 
      password: formData.password 
    }))
    
    // Update user profile
    dispatch(updateProfile({ 
      name: formData.name, 
      email: formData.email,
      joinDate: new Date().toISOString()
    }))
    
    navigate('/')
  }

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

          <h2 className="text-2xl font-bold text-white mb-2 text-center">Create account</h2>
          <p className="text-[#b3b3b3] text-center mb-8">Sign up to get started</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Full name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-[#121212] border border-[#282828] rounded-lg text-white placeholder-[#b3b3b3] focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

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
                  placeholder="At least 6 characters"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Confirm password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-[#121212] border border-[#282828] rounded-lg text-white placeholder-[#b3b3b3] focus:outline-none focus:ring-2 focus:ring-[#1DB954] focus:border-transparent"
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1DB954] hover:bg-[#1ed760] text-white font-bold py-3 rounded-full transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              Sign up
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#b3b3b3]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#1DB954] hover:text-[#1ed760] font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Register
