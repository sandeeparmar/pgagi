# ContentSphere

A Personalized, Interactive Content Discovery Dashboard

A modern, feature-rich content dashboard that enables users to discover, track, and interact with curated content from multiple sources in a unified interface. Built with React, Redux Toolkit, TypeScript, and Tailwind CSS.

## Features

### Core Functionality
- **Personalized Content Feed**: Unified stream of news, recommendations, and social posts
- **User Preferences**: Select and manage preferred categories (technology, sports, finance, entertainment, science, health)
- **Multiple API Integration**: 
  - News API for latest news articles
  - TMDB API for movie recommendations
  - YouTube API for video content
  - Mock Social Media API for social posts
- **Interactive Content Cards**: Beautiful cards with images, descriptions, and action buttons
- **Infinite Scrolling**: Optimized content loading with pagination support

### Dashboard Layout
- **Responsive Sidebar Navigation**: Easy navigation between sections
- **Top Header**: Global search with debouncing, user settings, and notifications
- **Three Main Sections**:
  - **Personalized Feed**: Your customized content stream
  - **Trending Section**: Top trending items across categories
  - **Favorites Section**: Bookmarked content

### Advanced UI/UX
- **Drag-and-Drop Reordering**: Reorder content cards using React DnD
- **Dark Mode**: Toggle between light and dark themes with CSS variables
- **Smooth Animations**: Framer Motion powered transitions and hover effects
- **Loading States**: Elegant loading indicators and empty states
- **Responsive Design**: Mobile-first, accessible design (WCAG-compliant)

### State Management
- **Redux Toolkit**: Centralized state management
- **Redux Persist**: Persistent user preferences and favorites
- **RTK Query**: Efficient API data fetching and caching
- **Optimized Performance**: Debouncing, caching, and pagination

### Testing
- **Unit Tests**: Component and reducer tests with Vitest
- **Integration Tests**: Content rendering and edge case handling
- **E2E Tests**: Playwright tests for critical user flows

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- API Keys (optional, app works with mock data):
  - News API key from [newsapi.org](https://newsapi.org)
  - TMDB API key from [themoviedb.org](https://www.themoviedb.org)
  - YouTube API key from [Google Cloud Console](https://console.cloud.google.com/)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd assignment
```

2. Install dependencies:
```bash
npm install
```

3. Add logo image (optional):
   - Place your ContentSphere logo image in the `public/` directory as `logo.png`
   - The logo will appear in the sidebar, header, and as the favicon
   - Supported formats: PNG, SVG, JPG
   - Recommended size: 512x512px or larger

4. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API keys:
```
VITE_NEWS_API_KEY=5494e15128ce4ea4b7a71632196e7848
VITE_TMDB_API_KEY=your_tmdb_api_key_here
VITE_YOUTUBE_API_KEY=AQ.Ab8RN6I9F6J1oDrEYyxHLA3Pv-0UBqN81n3labqRl4MszOqz1A
```

**Note**: The News API key and YouTube API key are already configured. The application works without TMDB API key using mock data for movies.

5. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run test:e2e` - Run end-to-end tests with Playwright
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # React components
│   ├── content/        # Content-related components
│   ├── layout/         # Layout components (Sidebar, Header)
│   ├── sections/       # Section components (Feed, Trending, Favorites)
│   └── ui/             # Reusable UI components
├── pages/              # Page components
├── store/              # Redux store configuration
│   ├── api/            # RTK Query API definitions
│   └── slices/         # Redux slices
├── types/              # TypeScript type definitions
├── hooks/              # Custom React hooks
└── test/               # Test utilities
```

## User Flow

1. **Initial Setup**: On first visit, users see default content feed
2. **Customize Preferences**: Navigate to Settings to select preferred categories
3. **Browse Content**: Explore personalized feed, trending items, or search for specific content
4. **Interact**: 
   - Click "Read More" or "Watch Now" to view full content
   - Click heart icon to add/remove favorites
   - Drag and drop cards to reorder your feed
5. **Search**: Use the global search bar to find content across all sources
6. **Profile**: Click on your profile button in the header to view and edit your profile, see statistics, and activity summary
7. **Dark Mode**: Toggle dark mode from Settings or use system preference

## API Integration

### News API
- Fetches latest news articles based on selected categories
- API key is configured: `5494e15128ce4ea4b7a71632196e7848`
- Falls back to mock data if API key is invalid

### TMDB API
- Retrieves popular movies and recommendations
- Falls back to mock data if API key is not provided

### YouTube API
- Fetches YouTube videos based on search queries
- API key is configured: `AQ.Ab8RN6I9F6J1oDrEYyxHLA3Pv-0UBqN81n3labqRl4MszOqz1A`
- Falls back to mock data if API key is invalid
- Supports video search and trending content

### Social Media API
- Currently uses mock data for social posts
- Can be extended to integrate with real social media APIs

## State Persistence

User preferences, favorites, and UI settings are automatically persisted using Redux Persist and localStorage. This ensures:
- Preferences persist across browser sessions
- Favorites are saved locally
- Dark mode preference is remembered

## Performance Optimizations

- **Debounced Search**: Reduces API calls while typing
- **RTK Query Caching**: Automatic caching of API responses
- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: Responsive images with proper sizing
- **Code Splitting**: Route-based code splitting

## Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader friendly
- Focus indicators
- Semantic HTML structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

## Deployment

### Build for Production
```bash
npm run build
```

The `dist` folder contains the production-ready build.

### Deploy to Vercel/Netlify
1. Connect your repository
2. Set environment variables if using real APIs
3. Deploy automatically on push



---

Built with ❤️ using React, Redux Toolkit, TypeScript, and Tailwind CSS
