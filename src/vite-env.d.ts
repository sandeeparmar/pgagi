/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_NEWS_API_KEY: string
  readonly VITE_TMDB_API_KEY: string
  readonly VITE_YOUTUBE_API_KEY: string
  readonly VITE_NEWS_API_URL: string
  readonly VITE_TMDB_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
