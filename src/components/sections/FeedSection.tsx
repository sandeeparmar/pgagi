import { useAppSelector } from '../../store/hooks'
import ContentCard from '../content/ContentCard'
import LoadingSpinner from '../ui/LoadingSpinner'
import EmptyState from '../ui/EmptyState'
import { ContentItem } from '../../types/content'
import { ChevronRight } from 'lucide-react'

interface FeedSectionProps {
  isLoading: boolean
  newsData?: ContentItem[]
  moviesData?: ContentItem[]
  youtubeData?: ContentItem[]
  socialData?: ContentItem[]
}

const FeedSection = ({ isLoading, newsData, moviesData, youtubeData, socialData }: FeedSectionProps) => {
  const { feed, order } = useAppSelector((state) => state.content)
  const { searchQuery } = useAppSelector((state) => state.ui)
  const { categories } = useAppSelector((state) => state.preferences)

  // Filter content by selected categories
  const filterByCategory = (items: ContentItem[] | undefined): ContentItem[] => {
    if (!items) return []
    if (categories.length === 0) return items
    return items.filter(item => {
      // For news items, check if category matches
      if (item.type === 'news' && item.category) {
        return categories.includes(item.category as any)
      }
      // For other types, include them
      return true
    })
  }

  // Filter the feed by categories
  const filteredFeed = filterByCategory(feed)

  // Reorder feed based on user's drag-and-drop order
  const orderedFeed = order
    .map((id) => filteredFeed.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => item !== undefined)

  const displayFeed = orderedFeed.length > 0 ? orderedFeed : filteredFeed

  if (isLoading && feed.length === 0) {
    return <LoadingSpinner />
  }

  if (feed.length === 0 && !isLoading) {
    return (
      <EmptyState
        title="No content available"
        message={searchQuery ? 'Try adjusting your search query' : 'Select categories in settings to see content'}
      />
    )
  }

  // Filter data by categories
  const filteredNewsData = filterByCategory(newsData)
  const filteredSocialData = filterByCategory(socialData)

  // Organize content by type for sections
  const editorPicks = [
    ...filteredNewsData.slice(0, 5),
    ...(moviesData || []).slice(0, 3),
  ]

  const trendingNow = [
    ...(youtubeData || []).slice(0, 6),
    ...(moviesData || []).slice(3, 6),
  ]

  const recentlyAdded = [
    ...filteredSocialData.slice(0, 5),
    ...filteredNewsData.slice(5, 8),
  ]

  const popularVideos = youtubeData?.slice(0, 6) || []

  const SectionCard = ({ title, items, showAll }: { title: string; items: ContentItem[]; showAll?: boolean }) => {
    if (items.length === 0) return null

    return (
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white hover:underline cursor-pointer">
            {title}
          </h2>
          {showAll && (
            <button className="text-[#b3b3b3] hover:text-white text-sm font-medium flex items-center gap-1">
              Show all
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {items.map((item, index) => (
            <div key={item.id} className="flex-shrink-0 w-[180px]">
              <ContentCard content={item} index={index} compact />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="pb-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Good evening</h1>
        <p className="text-[#b3b3b3]">Discover your personalized content</p>
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 mb-12">
        {displayFeed.slice(0, 6).map((item) => (
          <div
            key={item.id}
            className="bg-[#181818] hover:bg-[#282828] rounded-lg p-4 cursor-pointer transition-colors group"
          >
            <div className="aspect-square bg-gradient-to-br from-purple-500 to-pink-500 rounded mb-3 flex items-center justify-center">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover rounded" />
              ) : (
                <span className="text-white text-2xl font-bold">{item.title.charAt(0)}</span>
              )}
            </div>
            <h3 className="text-white font-semibold truncate group-hover:underline">{item.title}</h3>
            <p className="text-[#b3b3b3] text-sm truncate mt-1">{item.type}</p>
          </div>
        ))}
      </div>

      {/* Editor's Pick Section */}
      <SectionCard title="Editor's Pick" items={editorPicks} showAll />

      {/* Trending Now */}
      <SectionCard title="Trending Now" items={trendingNow} showAll />

      {/* Recently Added */}
      <SectionCard title="Recently Added" items={recentlyAdded} showAll />

      {/* Popular Videos */}
      {popularVideos.length > 0 && (
        <SectionCard title="Popular Videos" items={popularVideos} showAll />
      )}

      {/* Made for You */}
      <SectionCard title="Made for You" items={displayFeed.slice(10, 16)} showAll />
    </div>
  )
}

export default FeedSection
