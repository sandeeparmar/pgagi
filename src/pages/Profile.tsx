import { useState, useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { updateProfile, setAvatar } from '../store/slices/userSlice'
import { updateFavoritesCount } from '../store/slices/userSlice'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'
import { User, Mail, Calendar, Heart, Eye, Edit2, Save, X, Camera } from 'lucide-react'
import { motion } from 'framer-motion'

const Profile = () => {
  const dispatch = useAppDispatch()
  const user = useAppSelector((state) => state.user)
  const { user: authUser } = useAppSelector((state) => state.auth)
  const { items: favorites } = useAppSelector((state) => state.favorites)
  const { categories } = useAppSelector((state) => state.preferences)
  
  // Use authenticated user if available, otherwise fall back to user state
  const displayUser = authUser ? { ...user, name: authUser.name, email: authUser.email } : user
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    name: displayUser?.name || '',
    email: displayUser?.email || '',
    bio: displayUser?.bio || '',
  })

  useEffect(() => {
    if (displayUser) {
      setEditForm({
        name: displayUser.name || '',
        email: displayUser.email || '',
        bio: displayUser.bio || '',
      })
    }
  }, [displayUser])

  useEffect(() => {
    dispatch(updateFavoritesCount(favorites.length))
  }, [favorites.length, dispatch])

  const handleSave = () => {
    dispatch(updateProfile(editForm))
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm({
      name: displayUser.name,
      email: displayUser.email,
      bio: displayUser.bio || '',
    })
    setIsEditing(false)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 bg-[#121212]">
          <div className="max-w-4xl mx-auto">
            {/* Profile Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#181818] rounded-lg shadow-md p-6 mb-6"
            >
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Avatar */}
                <div className="relative">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-4xl font-bold">
                    {displayUser.avatar ? (
                      <img
                        src={displayUser.avatar}
                        alt={displayUser.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      displayUser.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  {isEditing && (
                    <button
                      className="absolute bottom-0 right-0 p-2 bg-primary-600 rounded-full text-white hover:bg-primary-700 transition-colors"
                      onClick={() => {
                        const url = prompt('Enter avatar URL:')
                        if (url) dispatch(setAvatar(url))
                      }}
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1 text-center md:text-left">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Name
                        </label>
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Bio
                        </label>
                        <textarea
                          value={editForm.bio}
                          onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                          rows={3}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleSave}
                          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                        <h1 className="text-3xl font-bold text-white">
                          {displayUser.name}
                        </h1>
                        <button
                          onClick={() => setIsEditing(true)}
                          className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-[#b3b3b3] mb-4">{displayUser.bio || 'No bio yet'}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          <span>{displayUser.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Joined {formatDate(displayUser.joinDate)}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                    <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {favorites.length}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Favorites</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <Eye className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {displayUser.totalViews}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Content Viewed</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                    <User className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {categories.length}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Categories</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Activity Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
            >
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                Activity Summary
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Selected Categories</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {categories.length > 0
                        ? categories.join(', ')
                        : 'No categories selected'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Favorite Content</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {favorites.length} items saved
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Member Since</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDate(displayUser.joinDate)}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Profile
