import { useAppSelector } from '../../store/hooks'
import ContentCard from '../content/ContentCard'
import EmptyState from '../ui/EmptyState'

const FavoritesSection = () => {
  const { items: favorites } = useAppSelector((state) => state.favorites)

  if (favorites.length === 0) {
    return (
      <EmptyState
        title="No favorites yet"
        message="Start adding content to your favorites to see them here"
      />
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Your Favorites ({favorites.length})
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((item, index) => (
          <ContentCard key={item.id} content={item} index={index} />
        ))}
      </div>
    </div>
  )
}

export default FavoritesSection
