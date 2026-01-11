# Quick Start Guide

## Installation

1. Install dependencies:
```bash
npm install
```

2. (Optional) Set up API keys in `.env`:
```
VITE_NEWS_API_KEY=your_key_here
VITE_TMDB_API_KEY=your_key_here
```

**Note**: The app works without API keys using mock data.

## Running the Application

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Key Features to Test

1. **Personalized Feed**: Navigate to Feed section to see content from multiple sources
2. **Category Selection**: Go to Settings to select preferred categories
3. **Search**: Use the search bar in the header (debounced, waits 500ms)
4. **Favorites**: Click the heart icon on any content card
5. **Drag & Drop**: Drag content cards to reorder them in the feed
6. **Dark Mode**: Toggle dark mode from Settings
7. **Trending**: Check the Trending section for popular content
8. **Responsive**: Resize the browser to see mobile-friendly layout

## Testing

```bash
# Unit tests
npm test

# E2E tests (requires dev server running)
npm run test:e2e
```

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.
