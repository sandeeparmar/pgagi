import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { setSearchQuery } from '../../store/slices/uiSlice'
import { useSearchContentQuery } from '../../store/api/contentApi'
import { ContentItem } from '../../types/content'
import { Search, ChevronLeft, ChevronRight, User } from 'lucide-react'
import { motion } from 'framer-motion'

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

const Header = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { searchQuery } = useAppSelector((state) => state.ui)
  const { user: authUser } = useAppSelector((state) => state.auth)
  const user = useAppSelector((state) => state.user)
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery)

  const debouncedSearchQuery = useDebounce(localSearchQuery, 500)

  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearchQuery))
  }, [debouncedSearchQuery, dispatch])

  const { data: searchResults, isLoading: isSearching } = useSearchContentQuery(
    { query: debouncedSearchQuery },
    { skip: !debouncedSearchQuery || debouncedSearchQuery.length < 2 }
  )

  const displayUser = authUser || user

  return (
    <header className="bg-[#121212] border-b border-[#282828] px-6 py-4 sticky top-0 z-30">
      <div className="flex items-center justify-between gap-4">
        {/* Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full bg-[#000000] hover:bg-[#181818] transition-colors">
            <ChevronLeft className="w-5 h-5 text-[#b3b3b3]" />
          </button>
          <button className="p-2 rounded-full bg-[#000000] hover:bg-[#181818] transition-colors">
            <ChevronRight className="w-5 h-5 text-[#b3b3b3]" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
            <input
              type="text"
              placeholder="What do you want to play?"
              value={localSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#181818] border-0 rounded-full text-white placeholder-[#b3b3b3] focus:outline-none focus:ring-2 focus:ring-white"
            />
            {isSearching && (
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <div className="w-4 h-4 border-2 border-[#1DB954] border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>

          {/* Search Results Dropdown */}
          {debouncedSearchQuery && debouncedSearchQuery.length >= 2 && searchResults && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full mt-2 w-full bg-[#181818] border border-[#282828] rounded-lg shadow-2xl z-50 max-h-96 overflow-y-auto"
            >
              {searchResults.length > 0 ? (
                <div className="p-2">
                  {searchResults.slice(0, 5).map((item: ContentItem) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 hover:bg-[#282828] rounded-lg transition-colors"
                    >
                      <p className="font-medium text-white">{item.title}</p>
                      <p className="text-sm text-[#b3b3b3] line-clamp-1">
                        {item.description}
                      </p>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-[#b3b3b3]">
                  No results found
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {displayUser ? (
            <button
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#181818] hover:bg-[#282828] text-white transition-colors"
            >
              {displayUser.avatar ? (
                <img
                  src={displayUser.avatar}
                  alt={displayUser.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 bg-[#1DB954] rounded-full flex items-center justify-center text-white font-bold">
                  {(authUser?.name || displayUser.name || 'U').charAt(0).toUpperCase()}
                </div>
              )}
              <span className="hidden md:inline font-medium">
                {(authUser?.name || displayUser.name || 'User').split(' ')[0]}
              </span>
            </button>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform"
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
