"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RefreshCw, ExternalLink, Clock, AlertCircle, Info } from "lucide-react"

interface Article {
  title: string
  description: string
  url: string
  urlToImage: string
  publishedAt: string
  source: {
    name: string
  }
}

interface NewsSource {
  id: string
  name: string
  articles: Article[]
  loading: boolean
  error: string | null
}

export default function NewsApp() {
  const [newsSources, setNewsSources] = useState<NewsSource[]>([
    { id: "bbc-news", name: "BBC News", articles: [], loading: true, error: null },
    { id: "cnn", name: "CNN", articles: [], loading: true, error: null },
    { id: "reuters", name: "Reuters", articles: [], loading: true, error: null },
    { id: "associated-press", name: "Associated Press", articles: [], loading: true, error: null },
  ])
  const [showApiKeyInfo, setShowApiKeyInfo] = useState(false)

  const fetchNewsForSource = async (sourceId: string) => {
    try {
      const response = await fetch(`/api/news?source=${sourceId}`)
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Failed to fetch news from ${sourceId}`)
      }
      const data = await response.json()
      return data.articles || []
    } catch (error) {
      console.error(`Error fetching news from ${sourceId}:`, error)
      throw error
    }
  }

  const loadNews = async () => {
    setNewsSources((prev) => prev.map((source) => ({ ...source, loading: true, error: null })))

    for (const source of newsSources) {
      try {
        const articles = await fetchNewsForSource(source.id)
        setNewsSources((prev) =>
          prev.map((s) =>
            s.id === source.id ? { ...s, articles: articles.slice(0, 5), loading: false, error: null } : s,
          ),
        )
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Failed to load news"
        setNewsSources((prev) =>
          prev.map((s) =>
            s.id === source.id
              ? {
                  ...s,
                  articles: [],
                  loading: false,
                  error: errorMessage,
                }
              : s,
          ),
        )

        // Show API key info if we get authentication errors
        if (errorMessage.includes("Invalid API key") || errorMessage.includes("401")) {
          setShowApiKeyInfo(true)
        }
      }
    }
  }

  useEffect(() => {
    loadNews()
  }, [])

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  const hasAnyArticles = newsSources.some((source) => source.articles.length > 0)
  const allLoading = newsSources.every((source) => source.loading)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">News Headlines</h1>
            <p className="text-muted-foreground">Latest headlines from major news sources</p>
          </div>
          <Button onClick={loadNews} variant="outline" className="flex items-center gap-2 bg-transparent">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
        </div>

        {/* API Key Setup Info */}
        {!hasAnyArticles && !allLoading && (
          <Alert className="mb-6">
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Demo Mode:</strong> To get live news data, you need to set up a NewsAPI.org API key.
              <br />
              1. Get a free API key from{" "}
              <a
                href="https://newsapi.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                newsapi.org
              </a>
              <br />
              2. Add it as <code className="bg-muted px-1 rounded">NEWS_API_KEY</code> in your Vercel Project Settings
              <br />
              Currently showing sample headlines to demonstrate the interface.
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-8">
          {newsSources.map((source) => (
            <Card key={source.id} className="w-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-2xl">{source.name}</span>
                  <Badge variant="secondary">{source.articles.length} articles</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {source.loading && (
                  <div className="flex items-center justify-center py-8">
                    <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
                    <span className="ml-2 text-muted-foreground">Loading headlines...</span>
                  </div>
                )}

                {source.error && (
                  <div className="text-center py-8">
                    <AlertCircle className="w-8 h-8 text-destructive mx-auto mb-2" />
                    <p className="text-destructive mb-2">Failed to load news from {source.name}</p>
                    <p className="text-sm text-muted-foreground">{source.error}</p>
                  </div>
                )}

                {!source.loading && !source.error && source.articles.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No headlines available</p>
                  </div>
                )}

                {!source.loading && !source.error && source.articles.length > 0 && (
                  <div className="space-y-4">
                    {source.articles.map((article, index) => (
                      <div key={index} className="border-b border-border last:border-b-0 pb-4 last:pb-0">
                        <div className="flex gap-4">
                          {article.urlToImage && (
                            <div className="flex-shrink-0">
                              <img
                                src={article.urlToImage || "/placeholder.svg"}
                                alt={article.title}
                                className="w-24 h-16 object-cover rounded-md"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none"
                                }}
                              />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{article.title}</h3>
                            {article.description && (
                              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{article.description}</p>
                            )}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                <span>{formatTimeAgo(article.publishedAt)}</span>
                              </div>
                              <a
                                href={article.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-primary hover:underline"
                              >
                                Read more
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
