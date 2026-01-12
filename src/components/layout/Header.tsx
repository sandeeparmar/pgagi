import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { setSearchQuery } from '../../store/slices/uiSlice'
import { useSearchContentQuery } from '../../store/api/contentApi'
import { ContentItem } from '../../types/content'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(handler)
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

  const { data: searchResults, isLoading } = useSearchContentQuery(
    { query: debouncedSearchQuery },
    { skip: !debouncedSearchQuery || debouncedSearchQuery.length < 2 }
  )

  // Normalize user shape so avatar is always optional but present on the type
  type DisplayUser = { name: string; email: string; avatar?: string }
  const displayUser: DisplayUser | null = authUser
    ? { ...user, ...authUser }
    : user

  return (
    <header className="bg-[#121212] border-b border-[#282828] px-6 py-4 sticky top-0 z-30">
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-2">
          <ChevronLeft className="w-5 h-5 text-[#b3b3b3]" />
          <ChevronRight className="w-5 h-5 text-[#b3b3b3]" />
        </div>

        <div className="flex-1 max-w-2xl relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#b3b3b3]" />
          <input
            value={localSearchQuery}
            onChange={(e) => setLocalSearchQuery(e.target.value)}
            placeholder="What do you want to play?"
            className="w-full pl-12 py-3 bg-[#181818] rounded-full text-white"
          />

          {isLoading && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin">
              ⏳
            </div>
          )}

          {searchResults && (
            <motion.div className="absolute top-full w-full bg-[#181818] rounded-lg mt-2">
              {searchResults.slice(0, 5).map((item: ContentItem) => (
                <a key={item.id} href={item.url} className="block p-3 hover:bg-[#282828]">
                  <p className="text-white">{item.title}</p>
                </a>
              ))}
            </motion.div>
          )}
        </div>

        {displayUser?.name ? (
          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2 bg-[#181818] px-4 py-2 rounded-full"
          >
            {displayUser?.avatar ? (
              <img src={displayUser.avatar} className="w-8 h-8 rounded-full" />
            ) : (
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                {(displayUser.name || 'U')[0].toUpperCase()}
              </div>
            )}
            <span>{displayUser.name.split(' ')[0]}</span>
          </button>
        ) : (
          <button onClick={() => navigate('/login')} className="bg-white px-6 py-2 rounded-full">
            Sign in
          </button>
        )}
      </div>
    </header>
  )
}

export default Header
