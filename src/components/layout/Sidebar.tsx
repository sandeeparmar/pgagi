import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { setActiveSection, toggleSidebar } from '../../store/slices/uiSlice'
import { logout } from '../../store/slices/authSlice'
import { Home, Search, Library, Heart, Plus, Settings, Menu, X, LogOut } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Sidebar = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { sidebarOpen, activeSection } = useAppSelector((state) => state.ui)
  const { isAuthenticated, user } = useAppSelector((state) => state.auth)
  const { items: favorites } = useAppSelector((state) => state.favorites)
  const location = useLocation()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const mainMenuItems = [
    { icon: Home, label: 'Home', section: 'feed' as const, path: '/' },
    { icon: Search, label: 'Search', section: null, path: '/', search: true },
    { icon: Library, label: 'Your Library', section: 'favorites' as const, path: '/' },
  ]

  const handleSectionClick = (section?: 'feed' | 'trending' | 'favorites') => {
    if (section) {
      dispatch(setActiveSection(section))
    }
  }

  return (
    <>
      {/* Mobile menu button */}
      {isMobile && (
        <button
          className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[#181818] shadow-md flex items-center gap-2"
          onClick={() => dispatch(toggleSidebar())}
        >
          {sidebarOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <>
              <img 
                src="/logo.png" 
                alt="ContentSphere" 
                className="w-6 h-6 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <Menu className="w-6 h-6 text-white" />
            </>
          )}
        </button>
      )}

      {/* Sidebar */}
      <AnimatePresence>
        {(sidebarOpen || !isMobile) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#000000] border-r border-[#282828] shadow-lg lg:shadow-none"
          >
            <div className="flex flex-col h-full">
              {/* Logo */}
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <img 
                    src="/logo.png" 
                    alt="ContentSphere Logo" 
                    className="w-10 h-10 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  <h1 className="text-xl font-bold text-white">ContentSphere</h1>
                </div>
              </div>

              {/* Main Navigation */}
              <nav className="px-3 mb-2">
                {mainMenuItems.map((item) => {
                  const Icon = item.icon
                  const isActive =
                    item.section === activeSection ||
                    (item.path === '/settings' && location.pathname === '/settings')

                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={() => handleSectionClick(item.section || undefined)}
                      className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all mb-1 ${
                        isActive
                          ? 'bg-[#282828] text-white'
                          : 'text-[#b3b3b3] hover:text-white hover:bg-[#181818]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  )
                })}
              </nav>

              {/* Your Library Section */}
              <div className="flex-1 overflow-y-auto px-3">
                <div className="flex items-center justify-between mb-4 px-4">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#181818] hover:bg-[#282828] text-white transition-colors">
                    <Plus className="w-5 h-5" />
                    <span className="font-medium">Create Playlist</span>
                  </button>
                </div>

                {/* Favorites Playlist */}
                <div className="px-4 mb-4">
                  <Link
                    to="/"
                    onClick={() => handleSectionClick('favorites')}
                    className="flex items-center gap-3 p-2 rounded hover:bg-[#181818] transition-colors group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white fill-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">Liked Content</p>
                      <p className="text-[#b3b3b3] text-sm">Playlist • {favorites.length} items</p>
                    </div>
                  </Link>
                </div>

                {/* Settings */}
                <div className="px-4 mb-4">
                  <Link
                    to="/settings"
                    className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                      location.pathname === '/settings'
                        ? 'bg-[#282828] text-white'
                        : 'text-[#b3b3b3] hover:text-white hover:bg-[#181818]'
                    }`}
                  >
                    <Settings className="w-5 h-5" />
                    <span className="font-medium">Settings</span>
                  </Link>
                </div>
              </div>

              {/* User Section */}
              {isAuthenticated && user && (
                <div className="p-4 border-t border-[#282828]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-[#1DB954] rounded-full flex items-center justify-center text-white font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{user.name}</p>
                      <p className="text-[#b3b3b3] text-xs truncate">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-[#b3b3b3] hover:text-white hover:bg-[#181818] transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Log out</span>
                  </button>
                </div>
              )}

              {!isAuthenticated && (
                <div className="p-4 border-t border-[#282828]">
                  <Link
                    to="/login"
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#1DB954] hover:bg-[#1ed760] text-white font-bold transition-colors"
                  >
                    Sign in
                  </Link>
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Overlay for mobile */}
      {sidebarOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}
    </>
  )
}

export default Sidebar
