'use client'

import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import TopNav from '@/components/layout/TopNav'
import BottomTabBar from '@/components/layout/BottomTabBar'
import GuideCard from '@/components/domain/GuideCard'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { guideCards } from '@/lib/mock-data'
import type { Category } from '@/types'
import Link from 'next/link'

const CATEGORIES: (Category | 'All')[] = [
  'All',
  'Business',
  'Transport',
  'Immigration',
  'Property',
  'Education',
  'Finance',
  'Utilities',
  'Other',
]

const SORT_OPTIONS = [
  { value: 'views', label: 'Most Viewed' },
  { value: 'updated', label: 'Recently Updated' },
  { value: 'verified', label: 'Most Verified' },
]

export default function BrowsePage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All')
  const [sortBy, setSortBy] = useState('views')

  const filtered = useMemo(() => {
    let results = [...guideCards]

    if (activeCategory !== 'All') {
      results = results.filter((g) => g.category === activeCategory)
    }

    if (query.trim()) {
      const q = query.toLowerCase()
      results = results.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q)
      )
    }

    if (sortBy === 'views') results.sort((a, b) => b.viewCount - a.viewCount)
    else if (sortBy === 'verified') results.sort((a, b) => b.verificationCount - a.verificationCount)
    else if (sortBy === 'updated')
      results.sort(
        (a, b) => new Date(b.lastVerifiedAt).getTime() - new Date(a.lastVerifiedAt).getTime()
      )

    return results
  }, [query, activeCategory, sortBy])

  return (
    <div className="min-h-screen bg-neutral-50 pb-16 desktop:pb-0">
      <TopNav />

      <main className="max-w-[1200px] mx-auto px-4 py-6 desktop:py-8">
        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-[28px] desktop:text-[36px] font-bold text-neutral-900 mb-1">
            Browse Guides
          </h1>
          <p className="text-body text-neutral-500">
            Verified step-by-step guides for Sierra Leone
          </p>
        </div>

        {/* Search + sort row */}
        <div className="flex gap-3 mb-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides..."
              className="w-full h-11 rounded-md bg-white border border-neutral-300 pl-9 pr-4 text-body placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
              aria-label="Search guides"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 rounded-md bg-white border border-neutral-300 pl-3 pr-8 text-body text-neutral-700 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
              aria-label="Sort by"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <SlidersHorizontal
              className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500 pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Category tabs */}
        <div
          className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-5"
          role="tablist"
          aria-label="Filter by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'shrink-0 h-9 px-4 rounded-full text-[13px] font-medium transition-colors border',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
                activeCategory === cat
                  ? 'bg-primary-100 text-primary-700 border-primary-100'
                  : 'bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-[14px] text-neutral-500 mb-4">
          {filtered.length === 0
            ? 'No guides found'
            : `${filtered.length} guide${filtered.length !== 1 ? 's' : ''} found${
                activeCategory !== 'All' ? ` in ${activeCategory}` : ''
              }${query ? ` for "${query}"` : ''}`}
        </p>

        {/* Guide grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4">
            {filtered.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-16 w-16 rounded-full bg-neutral-100 flex items-center justify-center mb-4">
              <Search className="h-7 w-7 text-neutral-400" aria-hidden="true" />
            </div>
            <h3 className="text-[18px] font-semibold text-neutral-900 mb-2">
              {query ? `No guides found for "${query}"` : `No guides yet in ${activeCategory}`}
            </h3>
            <p className="text-body text-neutral-500 max-w-sm mb-6">
              {query
                ? 'Try a different search term or browse by category.'
                : 'Be the first to document this process and help others.'}
            </p>
            <div className="flex gap-3 flex-wrap justify-center">
              {query && (
                <Button variant="secondary" onClick={() => setQuery('')} className="min-w-0">
                  Clear search
                </Button>
              )}
              <Link href="/submit">
                <Button>Submit a Guide</Button>
              </Link>
            </div>
          </div>
        )}
      </main>

      <BottomTabBar />
    </div>
  )
}
