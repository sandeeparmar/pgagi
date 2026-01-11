import { useAppSelector } from '../../store/hooks'
import ContentCard from '../content/ContentCard'
import LoadingSpinner from '../ui/LoadingSpinner'
import EmptyState from '../ui/EmptyState'

interface TrendingSectionProps {
  isLoading: boolean
}

const TrendingSection = ({ isLoading }: TrendingSectionProps) => {
  const { trending } = useAppSelector((state) => state.content)

  if (isLoading && trending.length === 0) {
    return <LoadingSpinner />
  }

  if (trending.length === 0) {
    return <EmptyState title="No trending content" message="Check back later for trending items" />
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Trending Now</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trending.map((item, index) => (
          <ContentCard key={item.id} content={item} index={index} />
        ))}
      </div>
    </div>
  )
}

export default TrendingSection
