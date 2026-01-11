import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { ContentItem, NewsArticle, Movie, SocialPost, YouTubeVideo } from '../../types/content'
import { Category } from '../slices/preferencesSlice'

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY || ''
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || ''
const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || ''

interface NewsResponse {
  articles: NewsArticle[]
  totalResults: number
  status: string
}

interface TMDBResponse {
  results: Movie[]
  page: number
  total_pages: number
}

interface YouTubeResponse {
  items: YouTubeVideo[]
  pageInfo: {
    totalResults: number
    resultsPerPage: number
  }
}

// Mock social media posts
const mockSocialPosts: SocialPost[] = [
  {
    id: 'social-1',
    text: 'Exciting news in the tech world! #technology #innovation',
    author: 'TechNews',
    hashtags: ['technology', 'innovation'],
    likes: 1250,
    shares: 320,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'social-2',
    text: 'Amazing sports highlights from this weekend! #sports #highlights',
    author: 'SportsCenter',
    hashtags: ['sports', 'highlights'],
    likes: 890,
    shares: 150,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'social-3',
    text: 'Market analysis: What to watch this week #finance #stocks',
    author: 'FinanceDaily',
    hashtags: ['finance', 'stocks'],
    likes: 2100,
    shares: 450,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
]

const categoryToNewsCategory: Record<Category, string> = {
  technology: 'technology',
  sports: 'sports',
  finance: 'business',
  entertainment: 'entertainment',
  science: 'science',
  health: 'health',
}

export const contentApi = createApi({
  reducerPath: 'contentApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
  }),
  tagTypes: ['News', 'Movies', 'Social', 'YouTube'],
  endpoints: (builder) => ({
    getNews: builder.query<ContentItem[], { categories: Category[]; page?: number; query?: string }>({
      queryFn: async ({ categories, page = 1, query }) => {
        try {
          if (!NEWS_API_KEY) {
            // Return mock data if API key is not available
            const mockNews: ContentItem[] = categories.flatMap((cat, idx) => [
              {
                id: `news-${cat}-${idx}-1`,
                type: 'news',
                title: `Sample ${cat} News Article ${idx + 1}`,
                description: `This is a sample news article about ${cat}.`,
                imageUrl: 'https://via.placeholder.com/400x250?text=News',
                url: `https://example.com/news/${cat}-${idx}-1`,
                source: 'Sample News',
                category: cat,
                publishedAt: new Date().toISOString(),
              },
            ])
            return { data: mockNews }
          }

          // Fetch news for all selected categories
          if (query) {
            // If there's a search query, use everything endpoint
            const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&page=${page}&pageSize=20&apiKey=${NEWS_API_KEY}`
            const response = await fetch(url)
            const data: NewsResponse = await response.json()

            if (data.status === 'error') {
              throw new Error('News API error')
            }

            const items: ContentItem[] = data.articles.map((article, idx) => {
              // Try to match article to a category
              const matchedCategory = categories.find(cat => 
                article.title?.toLowerCase().includes(cat.toLowerCase()) ||
                article.description?.toLowerCase().includes(cat.toLowerCase())
              ) || categories[0] || 'technology'

              return {
                id: `news-${article.url}-${idx}`,
                type: 'news',
                title: article.title,
                description: article.description || '',
                imageUrl: article.urlToImage || undefined,
                url: article.url,
                source: article.source.name,
                author: article.author || undefined,
                category: matchedCategory,
                publishedAt: article.publishedAt,
              }
            })

            return { data: items }
          } else {
            // Fetch news for each category and combine
            const allItems: ContentItem[] = []
            
            for (const category of categories) {
              const newsCategory = categoryToNewsCategory[category] || 'general'
              const url = `https://newsapi.org/v2/top-headlines?category=${newsCategory}&page=${page}&pageSize=10&apiKey=${NEWS_API_KEY}`
              
              try {
                const response = await fetch(url)
                const data: NewsResponse = await response.json()

                if (data.status !== 'error' && data.articles) {
                  const items: ContentItem[] = data.articles.map((article, idx) => ({
                    id: `news-${article.url}-${category}-${idx}`,
                    type: 'news',
                    title: article.title,
                    description: article.description || '',
                    imageUrl: article.urlToImage || undefined,
                    url: article.url,
                    source: article.source.name,
                    author: article.author || undefined,
                    category: category,
                    publishedAt: article.publishedAt,
                  }))
                  allItems.push(...items)
                }
              } catch (err) {
                // Continue with other categories if one fails
                console.error(`Failed to fetch news for category ${category}:`, err)
              }
            }

            // If no items from API, return mock data
            if (allItems.length === 0) {
              const mockNews: ContentItem[] = categories.flatMap((cat, idx) => [
                {
                  id: `news-${cat}-${idx}-1`,
                  type: 'news',
                  title: `Sample ${cat} News Article ${idx + 1}`,
                  description: `This is a sample news article about ${cat}.`,
                  imageUrl: 'https://via.placeholder.com/400x250?text=News',
                  url: `https://example.com/news/${cat}-${idx}-1`,
                  source: 'Sample News',
                  category: cat,
                  publishedAt: new Date().toISOString(),
                },
              ])
              return { data: mockNews }
            }

            return { data: allItems }
          }
        } catch (error) {
          // Return mock data on error
          const mockNews: ContentItem[] = categories.flatMap((cat, idx) => [
            {
              id: `news-${cat}-${idx}-1`,
              type: 'news',
              title: `Sample ${cat} News Article ${idx + 1}`,
              description: `This is a sample news article about ${cat}.`,
              imageUrl: 'https://via.placeholder.com/400x250?text=News',
              url: `https://example.com/news/${cat}-${idx}-1`,
              source: 'Sample News',
              category: cat,
              publishedAt: new Date().toISOString(),
            },
          ])
          return { data: mockNews }
        }
      },
      providesTags: ['News'],
    }),

    getMovies: builder.query<ContentItem[], { page?: number; query?: string }>({
      queryFn: async ({ page = 1, query }) => {
        try {
          if (!TMDB_API_KEY) {
            // Return mock data
            const mockMovies: ContentItem[] = [
              {
                id: 'movie-1',
                type: 'movie',
                title: 'Sample Movie 1',
                description: 'An exciting action movie with great visuals.',
                imageUrl: 'https://via.placeholder.com/400x600?text=Movie',
                url: 'https://example.com/movie/1',
                metadata: {
                  rating: 8.5,
                  duration: '120 min',
                  genre: ['Action', 'Adventure'],
                },
              },
            ]
            return { data: mockMovies }
          }

          const url = query
            ? `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
            : `https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&page=${page}`

          const response = await fetch(url)
          const data: TMDBResponse = await response.json()

          const items: ContentItem[] = data.results.map((movie) => ({
            id: `movie-${movie.id}`,
            type: 'movie',
            title: movie.title,
            description: movie.overview,
            imageUrl: movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : undefined,
            url: `https://www.themoviedb.org/movie/${movie.id}`,
            metadata: {
              rating: movie.vote_average,
              genre: movie.genre_ids.map(String),
            },
            publishedAt: movie.release_date,
          }))

          return { data: items }
        } catch (error) {
          // Return mock data on error
          const mockMovies: ContentItem[] = [
            {
              id: 'movie-1',
              type: 'movie',
              title: 'Sample Movie 1',
              description: 'An exciting action movie with great visuals.',
              imageUrl: 'https://via.placeholder.com/400x600?text=Movie',
              url: 'https://example.com/movie/1',
              metadata: {
                rating: 8.5,
                duration: '120 min',
                genre: ['Action', 'Adventure'],
              },
            },
          ]
          return { data: mockMovies }
        }
      },
      providesTags: ['Movies'],
    }),

    getSocialPosts: builder.query<ContentItem[], { hashtags?: string[]; page?: number }>({
      queryFn: async ({ hashtags }) => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 300))

        // Filter mock posts by hashtags if provided
        let filteredPosts = mockSocialPosts
        if (hashtags && hashtags.length > 0) {
          filteredPosts = mockSocialPosts.filter((post) =>
            post.hashtags.some((tag) => hashtags.includes(tag))
          )
        }

        const items: ContentItem[] = filteredPosts.map((post) => ({
          id: post.id,
          type: 'social',
          title: post.text,
          description: post.text,
          author: post.author,
          imageUrl: post.imageUrl,
          url: `https://example.com/post/${post.id}`,
          metadata: {
            hashtags: post.hashtags,
            likes: post.likes,
            shares: post.shares,
          },
          publishedAt: post.createdAt,
        }))

        return { data: items }
      },
      providesTags: ['Social'],
    }),

    getYouTubeVideos: builder.query<ContentItem[], { query?: string; page?: number; maxResults?: number }>({
      queryFn: async ({ query, page = 1, maxResults = 10 }) => {
        try {
          if (!YOUTUBE_API_KEY) {
            // Return mock data if API key is not available
            const mockVideos: ContentItem[] = [
              {
                id: 'youtube-1',
                type: 'youtube',
                title: 'Sample YouTube Video 1',
                description: 'This is a sample YouTube video description.',
                imageUrl: 'https://via.placeholder.com/480x360?text=YouTube',
                url: 'https://www.youtube.com/watch?v=sample1',
                source: 'YouTube',
                author: 'Sample Channel',
                metadata: {
                  duration: '10:30',
                  likes: 1500,
                },
                publishedAt: new Date().toISOString(),
              },
            ]
            return { data: mockVideos }
          }

          const searchQuery = query || 'popular'
          const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(searchQuery)}&type=video&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`

          const response = await fetch(url)
          const data: YouTubeResponse = await response.json()

          if (!data.items || data.items.length === 0) {
            return { data: [] }
          }

          // Fetch video statistics for each video
          const videoIds = data.items.map(item => item.id.videoId).join(',')
          const statsUrl = `https://www.googleapis.com/youtube/v3/videos?part=statistics,snippet&id=${videoIds}&key=${YOUTUBE_API_KEY}`
          
          let videoStats: any = {}
          try {
            const statsResponse = await fetch(statsUrl)
            const statsData = await statsResponse.json()
            if (statsData.items) {
              statsData.items.forEach((item: any) => {
                videoStats[item.id] = item.statistics
              })
            }
          } catch (error) {
            // Continue without statistics if the request fails
          }

          const items: ContentItem[] = data.items.map((video) => {
            const stats = videoStats[video.id.videoId]
            return {
              id: `youtube-${video.id.videoId}`,
              type: 'youtube',
              title: video.snippet.title,
              description: video.snippet.description,
              imageUrl: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium?.url,
              url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
              source: 'YouTube',
              author: video.snippet.channelTitle,
              metadata: {
                likes: stats ? parseInt(stats.likeCount || '0') : undefined,
                shares: stats ? parseInt(stats.commentCount || '0') : undefined,
              },
              publishedAt: video.snippet.publishedAt,
            }
          })

          return { data: items }
        } catch (error) {
          // Return mock data on error
          const mockVideos: ContentItem[] = [
            {
              id: 'youtube-1',
              type: 'youtube',
              title: 'Sample YouTube Video 1',
              description: 'This is a sample YouTube video description.',
              imageUrl: 'https://via.placeholder.com/480x360?text=YouTube',
              url: 'https://www.youtube.com/watch?v=sample1',
              source: 'YouTube',
              author: 'Sample Channel',
              metadata: {
                duration: '10:30',
                likes: 1500,
              },
              publishedAt: new Date().toISOString(),
            },
          ]
          return { data: mockVideos }
        }
      },
      providesTags: ['YouTube'],
    }),

    searchContent: builder.query<ContentItem[], { query: string; page?: number }>({
      queryFn: async ({ query }) => {
        try {
          // Search news, movies, and YouTube videos
          const newsUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&pageSize=5&apiKey=${NEWS_API_KEY}`
          const moviesUrl = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=1`
          const youtubeUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=5&key=${YOUTUBE_API_KEY}`

          const [newsResponse, moviesResponse, youtubeResponse] = await Promise.all([
            NEWS_API_KEY ? fetch(newsUrl).catch(() => null) : Promise.resolve(null),
            TMDB_API_KEY ? fetch(moviesUrl).catch(() => null) : Promise.resolve(null),
            YOUTUBE_API_KEY ? fetch(youtubeUrl).catch(() => null) : Promise.resolve(null),
          ])

          const news: ContentItem[] = []
          const movies: ContentItem[] = []
          const videos: ContentItem[] = []

          if (newsResponse && newsResponse.ok) {
            const newsData: NewsResponse = await newsResponse.json()
            if (newsData.articles) {
              news.push(...newsData.articles.map((article, idx) => ({
                id: `news-${article.url}-${idx}`,
                type: 'news' as const,
                title: article.title,
                description: article.description || '',
                imageUrl: article.urlToImage || undefined,
                url: article.url,
                source: article.source.name,
                author: article.author || undefined,
                publishedAt: article.publishedAt,
              })))
            }
          }

          if (moviesResponse && moviesResponse.ok) {
            const moviesData: TMDBResponse = await moviesResponse.json()
            if (moviesData.results) {
              movies.push(...moviesData.results.map((movie) => ({
                id: `movie-${movie.id}`,
                type: 'movie' as const,
                title: movie.title,
                description: movie.overview,
                imageUrl: movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : undefined,
                url: `https://www.themoviedb.org/movie/${movie.id}`,
                metadata: {
                  rating: movie.vote_average,
                  genre: movie.genre_ids.map(String),
                },
                publishedAt: movie.release_date,
              })))
            }
          }

          if (youtubeResponse && youtubeResponse.ok) {
            const youtubeData: YouTubeResponse = await youtubeResponse.json()
            if (youtubeData.items) {
              videos.push(...youtubeData.items.map((video) => ({
                id: `youtube-${video.id.videoId}`,
                type: 'youtube' as const,
                title: video.snippet.title,
                description: video.snippet.description,
                imageUrl: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium?.url,
                url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
                source: 'YouTube',
                author: video.snippet.channelTitle,
                publishedAt: video.snippet.publishedAt,
              })))
            }
          }

          return { data: [...news, ...movies, ...videos] }
        } catch {
          return { data: [] }
        }
      },
    }),
  }),
})

export const {
  useGetNewsQuery,
  useGetMoviesQuery,
  useGetSocialPostsQuery,
  useGetYouTubeVideosQuery,
  useSearchContentQuery,
  useLazyGetNewsQuery,
  useLazyGetMoviesQuery,
  useLazyGetSocialPostsQuery,
  useLazyGetYouTubeVideosQuery,
} = contentApi
