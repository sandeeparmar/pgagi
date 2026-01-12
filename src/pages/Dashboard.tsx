import { useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import {
  useGetNewsQuery,
  useGetMoviesQuery,
  useGetSocialPostsQuery,
  useGetYouTubeVideosQuery,
} from '../store/api/contentApi'
import { setFeed, setTrending } from '../store/slices/contentSlice'
import { incrementViews } from '../store/slices/userSlice'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'
import FeedSection from '../components/sections/FeedSection'
import TrendingSection from '../components/sections/TrendingSection'
import FavoritesSection from '../components/sections/FavoritesSection'
import { ContentItem } from '../types/content'
import { Category } from '../store/slices/preferencesSlice'

const Dashboard = () => {
  const dispatch = useAppDispatch()

  const { categories } = useAppSelector((state) => state.preferences)
  const { activeSection, searchQuery } = useAppSelector((state) => state.ui)

  // ✅ Ensure correct Category[] type
  const selectedCategories: Category[] =
    categories.length > 0 ? categories : (['technology'] as Category[])

  const { data: newsData, isLoading: newsLoading } = useGetNewsQuery(
    {
      categories: selectedCategories,
      query: searchQuery || undefined,
    },
    {
      skip: false,
    }
  )

  const { data: moviesData, isLoading: moviesLoading } = useGetMoviesQuery({
    query: searchQuery || undefined,
  })

  const { data: socialData, isLoading: socialLoading } =
    useGetSocialPostsQuery({
      hashtags: selectedCategories,
    })

  const { data: youtubeData, isLoading: youtubeLoading } =
    useGetYouTubeVideosQuery({
      query: searchQuery || 'popular',
      maxResults: 10,
    })

  useEffect(() => {
    const filterByCategory = (
      items: ContentItem[] | undefined
    ): ContentItem[] => {
      if (!items) return []
      if (categories.length === 0) return items

      return items.filter((item) => {
        if (item.type === 'news' && item.category) {
          return categories.includes(item.category as Category)
        }
        return true
      })
    }

    const filteredNews = filterByCategory(newsData)
    const filteredMovies = moviesData || []
    const filteredSocial = filterByCategory(socialData)
    const filteredYoutube = youtubeData || []

    const allContent: ContentItem[] = [
      ...filteredNews.slice(0, 10),
      ...filteredMovies.slice(0, 10),
      ...filteredSocial.slice(0, 5),
      ...filteredYoutube.slice(0, 10),
    ]

    if (activeSection === 'feed') {
      dispatch(setFeed(allContent))
      dispatch(incrementViews())
    }
  }, [
    newsData,
    moviesData,
    socialData,
    youtubeData,
    activeSection,
    categories,
    dispatch,
  ])

  useEffect(() => {
    if (newsData && moviesData) {
      const trendingContent: ContentItem[] = [
        ...newsData.slice(0, 3),
        ...moviesData.slice(0, 2),
      ]
      dispatch(setTrending(trendingContent))
    }
  }, [newsData, moviesData, dispatch])

  const isLoading =
    newsLoading || moviesLoading || socialLoading || youtubeLoading

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 bg-[#121212]">
          {activeSection === 'feed' && (
            <FeedSection
              isLoading={isLoading}
              newsData={newsData}
              moviesData={moviesData}
              youtubeData={youtubeData}
              socialData={socialData}
            />
          )}
          {activeSection === 'trending' && (
            <TrendingSection isLoading={isLoading} />
          )}
          {activeSection === 'favorites' && <FavoritesSection />}
        </main>
      </div>
    </div>
  )
}

export default Dashboard
