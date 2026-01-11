export type ContentType = 'news' | 'movie' | 'social' | 'youtube'

export interface ContentItem {
  id: string
  type: ContentType
  title: string
  description: string
  imageUrl?: string
  url?: string
  source?: string
  author?: string
  publishedAt?: string
  category?: string
  metadata?: {
    rating?: number
    duration?: string
    genre?: string[]
    hashtags?: string[]
    likes?: number
    shares?: number
  }
}

export interface NewsArticle {
  source: { id: string | null; name: string }
  author: string | null
  title: string
  description: string
  url: string
  urlToImage: string | null
  publishedAt: string
  content: string | null
}

export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  genre_ids: number[]
}

export interface SocialPost {
  id: string
  text: string
  author: string
  avatar?: string
  imageUrl?: string
  hashtags: string[]
  likes: number
  shares: number
  createdAt: string
}

export interface YouTubeVideo {
  id: {
    videoId: string
  }
  snippet: {
    title: string
    description: string
    thumbnails: {
      high: {
        url: string
      }
      medium: {
        url: string
      }
    }
    channelTitle: string
    publishedAt: string
  }
  statistics?: {
    viewCount: string
    likeCount: string
    commentCount: string
  }
}
