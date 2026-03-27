# 📰 Headlines - News Aggregator

A modern, responsive news headlines aggregator that fetches and displays the latest articles from multiple trusted news sources in real-time.

## 📋 About

This project aggregates news headlines from major news sources including BBC News, CNN, Reuters, and Associated Press. It features a clean, card-based interface with real-time updates, responsive design, and smooth user interactions.

## 🚀 Tech Stack

### Frontend Framework
- **Next.js 15** - React framework with App Router
- **React 19** - UI library with modern hooks
- **TypeScript** - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library
- **Inter Font** - Modern, readable typography

### Data & API
- **NewsAPI.org** - External news data provider
- **Next.js API Routes** - Server-side data fetching

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **TypeScript Compiler** - Type checking

## 📁 Project Structure

```
headlines/
├── src/
│   ├── app/
│   │   ├── api/news/
│   │   │   └── route.ts          # News API endpoint
│   │   ├── globals.css           # Global styles & Tailwind config
│   │   ├── layout.tsx            # Root layout component
│   │   └── page.tsx              # Main news dashboard
│   └── components/
│       └── ui/                   # Reusable UI components
│           ├── alert.tsx
│           ├── badge.tsx
│           ├── button.tsx
│           └── card.tsx
├── public/                       # Static assets
├── package.json                  # Dependencies & scripts
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS config
└── tsconfig.json                # TypeScript configuration
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/headlines.git
   cd headlines
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   # Create .env.local file
   NEWS_API_KEY=your_newsapi_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📡 API Integration

The application integrates with [NewsAPI.org](https://newsapi.org/) to fetch news headlines. The API endpoint (`/api/news`) handles:

- Source-specific article fetching
- Error handling and fallbacks
- Mock data for development/demo purposes
- Rate limiting and caching considerations

### API Route Structure
```typescript
GET /api/news?source=bbc-news
// Returns: { articles: Article[], status: string }
```

## 🎨 UI Components

### Core Components
- **NewsCard**: Displays individual article information
- **SourceBadge**: Identifies news source with color coding
- **RefreshButton**: Manual data refresh functionality
- **ErrorAlert**: User-friendly error messaging

### Design System
- **Color Palette**: Modern dark/light theme support
- **Typography**: Inter font family for optimal readability
- **Spacing**: Consistent spacing using Tailwind's spacing scale
- **Animations**: Smooth transitions and loading states
