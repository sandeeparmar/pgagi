import { useDrag, useDrop } from 'react-dnd'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { toggleFavorite } from '../../store/slices/favoritesSlice'
import { reorderContent } from '../../store/slices/contentSlice'
import { ContentItem } from '../../types/content'
import { Heart, ExternalLink, Calendar, User } from 'lucide-react'
import { motion } from 'framer-motion'

interface ContentCardProps {
  content: ContentItem
  index: number
  compact?: boolean
}

const ContentCard = ({ content, index, compact = false }: ContentCardProps) => {
  const dispatch = useAppDispatch()
  const { items: favorites } = useAppSelector((state) => state.favorites)
  const isFavorite = favorites.some((item) => item.id === content.id)

  const [{ isDragging }, drag] = useDrag({
    type: 'CONTENT_CARD',
    item: { id: content.id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  })

  const [, drop] = useDrop({
    accept: 'CONTENT_CARD',
    hover: (draggedItem: { id: string; index: number }) => {
      if (draggedItem.index !== index) {
        dispatch(reorderContent({ dragIndex: draggedItem.index, hoverIndex: index }))
        draggedItem.index = index
      }
    },
  })

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch(toggleFavorite(content))
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'news':
        return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
      case 'movie':
        return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
      case 'social':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    }
  }

  if (compact) {
    return (
      <div className="group cursor-pointer">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-[#181818] hover:bg-[#282828] rounded-lg p-4 transition-all duration-200"
        >
          <div className="relative mb-3">
            <div className="aspect-square bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg overflow-hidden">
              {content.imageUrl ? (
                <img 
                  src={content.imageUrl} 
                  alt={content.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">{content.title.charAt(0)}</span>
                </div>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleFavoriteClick}
              className="absolute bottom-2 right-2 w-10 h-10 bg-[#1DB954] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-white text-white' : 'text-white'
                }`}
              />
            </motion.button>
          </div>
          <h3 className="text-white font-semibold truncate mb-1">{content.title}</h3>
          <p className="text-[#b3b3b3] text-sm line-clamp-2">{content.description || content.type}</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div ref={(node) => drag(drop(node))} className="h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        className={`h-full bg-[#181818] hover:bg-[#282828] rounded-lg shadow-md overflow-hidden transition-all duration-300 ${
          isDragging ? 'opacity-50' : 'hover:shadow-xl'
        } cursor-move`}
      >
        {/* Image */}
        {content.imageUrl && (
          <div className="relative h-48 overflow-hidden">
            <motion.img
              src={content.imageUrl}
              alt={content.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute top-2 left-2">
              <span
                className={`px-2 py-1 text-xs font-semibold rounded ${getTypeBadgeColor(
                  content.type
                )}`}
              >
                {content.type.toUpperCase()}
              </span>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleFavoriteClick}
              className="absolute top-2 right-2 p-2 rounded-full bg-white dark:bg-gray-800 shadow-md"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite
                    ? 'fill-red-500 text-red-500'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              />
            </motion.button>
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold mb-2 text-white line-clamp-2">
            {content.title}
          </h3>
          <p className="text-sm text-[#b3b3b3] mb-4 line-clamp-3">
            {content.description}
          </p>

          {/* Metadata */}
          <div className="flex flex-wrap gap-2 mb-4 text-xs text-[#b3b3b3]">
            {content.author && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{content.author}</span>
              </div>
            )}
            {content.publishedAt && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{new Date(content.publishedAt).toLocaleDateString()}</span>
              </div>
            )}
            {content.metadata?.rating && (
              <div className="flex items-center gap-1">
                <span>⭐ {content.metadata.rating.toFixed(1)}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            {content.url && (
              <a
                href={content.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#1DB954] text-white rounded-lg hover:bg-[#1ed760] transition-colors"
              >
                {content.type === 'movie' ? 'Watch Now' : 'Read More'}
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ContentCard
