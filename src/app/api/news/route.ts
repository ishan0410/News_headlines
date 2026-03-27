import { type NextRequest, NextResponse } from "next/server"

// const NEWS_API_KEY = process.env.NEWS_API_KEY
const NEWS_API_KEY = "f02aed8a5f35499198eab12f151b40f3"
const NEWS_API_BASE_URL = "https://newsapi.org/v2"

// Mock data for when API key is not available
const mockData = {
  "bbc-news": {
    articles: [
      {
        title: "Global Climate Summit Reaches Historic Agreement",
        description: "World leaders agree on ambitious new targets for carbon reduction in landmark climate deal.",
        url: "https://example.com/climate-summit",
        urlToImage: "/climate-summit-global.png",
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        source: { name: "BBC News" },
      },
      {
        title: "Technology Breakthrough in Renewable Energy",
        description: "Scientists develop new solar panel technology that could revolutionize clean energy production.",
        url: "https://example.com/solar-breakthrough",
        urlToImage: "/solar-panels-rooftop.png",
        publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        source: { name: "BBC News" },
      },
    ],
  },
  cnn: {
    articles: [
      {
        title: "Economic Markets Show Strong Recovery",
        description: "Stock markets reach new highs as economic indicators point to sustained growth.",
        url: "https://example.com/market-recovery",
        urlToImage: "/stock-market-analysis.png",
        publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        source: { name: "CNN" },
      },
      {
        title: "Space Mission Launches Successfully",
        description: "International space station receives new crew members in successful launch mission.",
        url: "https://example.com/space-mission",
        urlToImage: "/powerful-rocket-launch.png",
        publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        source: { name: "CNN" },
      },
    ],
  },
  reuters: {
    articles: [
      {
        title: "International Trade Agreement Signed",
        description: "Major economies sign comprehensive trade deal expected to boost global commerce.",
        url: "https://example.com/trade-agreement",
        urlToImage: "/placeholder-v5lkl.png",
        publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        source: { name: "Reuters" },
      },
      {
        title: "Medical Research Breakthrough Announced",
        description: "Researchers announce promising results in new treatment for chronic diseases.",
        url: "https://example.com/medical-breakthrough",
        urlToImage: "/medical-research-lab.png",
        publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        source: { name: "Reuters" },
      },
    ],
  },
  "associated-press": {
    articles: [
      {
        title: "Education Reform Initiative Launched",
        description: "New educational programs aim to improve access to quality education worldwide.",
        url: "https://example.com/education-reform",
        urlToImage: "/education-classroom.png",
        publishedAt: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
        source: { name: "Associated Press" },
      },
      {
        title: "Cultural Festival Celebrates Diversity",
        description: "Annual international festival showcases art, music, and traditions from around the world.",
        url: "https://example.com/cultural-festival",
        urlToImage: "/vibrant-cultural-festival.png",
        publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        source: { name: "Associated Press" },
      },
    ],
  },
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const source = searchParams.get("source")

  if (!source) {
    return NextResponse.json({ error: "Source parameter is required" }, { status: 400 })
  }

  // If no API key is set, return mock data
  if (!NEWS_API_KEY) {
    console.log("NEWS_API_KEY not found, returning mock data")
    const mockArticles = mockData[source as keyof typeof mockData]
    if (mockArticles) {
      return NextResponse.json(mockArticles)
    }
    return NextResponse.json({ articles: [] })
  }

  try {
    console.log(`Fetching news from NewsAPI for source: ${source}`)
    const response = await fetch(`${NEWS_API_BASE_URL}/top-headlines?sources=${source}&apiKey=${NEWS_API_KEY}`, {
      headers: {
        "User-Agent": "NewsApp/1.0",
      },
      next: { revalidate: 300 }, // Cache for 5 minutes
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error("NewsAPI error:", errorData)

      if (response.status === 401) {
        return NextResponse.json(
          { error: "Invalid API key. Please check your NEWS_API_KEY environment variable." },
          { status: 401 },
        )
      }

      if (response.status === 429) {
        return NextResponse.json({ error: "Rate limit exceeded. Please try again later." }, { status: 429 })
      }

      return NextResponse.json(
        { error: `NewsAPI returned ${response.status}: ${errorData.message || "Unknown error"}` },
        { status: response.status },
      )
    }

    const data = await response.json()
    console.log(`Successfully fetched ${data.articles?.length || 0} articles from ${source}`)
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching news:", error)
    return NextResponse.json({ error: "Failed to fetch news data" }, { status: 500 })
  }
}
