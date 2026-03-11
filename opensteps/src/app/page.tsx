import Link from 'next/link'
import {
  Search,
  Briefcase,
  Car,
  Globe,
  Home,
  GraduationCap,
  DollarSign,
  Zap,
  MoreHorizontal,
  ArrowRight,
} from 'lucide-react'
import TopNav from '@/components/layout/TopNav'
import BottomTabBar from '@/components/layout/BottomTabBar'
import GuideCard from '@/components/domain/GuideCard'
import Button from '@/components/ui/Button'
import { guideCards } from '@/lib/mock-data'
import type { Category } from '@/types'

const categories: { name: Category | 'Other'; icon: React.ElementType; href: string }[] = [
  { name: 'Business', icon: Briefcase, href: '/browse?category=Business' },
  { name: 'Transport', icon: Car, href: '/browse?category=Transport' },
  { name: 'Immigration', icon: Globe, href: '/browse?category=Immigration' },
  { name: 'Property', icon: Home, href: '/browse?category=Property' },
  { name: 'Education', icon: GraduationCap, href: '/browse?category=Education' },
  { name: 'Finance', icon: DollarSign, href: '/browse?category=Finance' },
  { name: 'Utilities', icon: Zap, href: '/browse?category=Utilities' },
  { name: 'Other', icon: MoreHorizontal, href: '/browse?category=Other' },
]

const popularGuides = guideCards.filter((g) => g.status === 'published').slice(0, 3)
const recentGuides = guideCards.slice(3, 6)

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-50 pb-16 desktop:pb-0">
      <TopNav />

      <main id="main-content">
        {/* Hero */}
        <section className="bg-primary-50 border-b border-primary-100">
          <div className="max-w-[800px] mx-auto px-4 py-12 desktop:py-16 text-center">
            <h1 className="text-[28px] tablet:text-[36px] font-bold text-primary-900 mb-3 text-balance">
              Find the exact steps to get things done.
            </h1>
            <p className="text-body desktop:text-body-lg text-neutral-500 mb-8 max-w-md mx-auto">
              Verified guides for government processes, licenses, and more — starting in Sierra Leone.
            </p>

            {/* Search bar */}
            <div className="relative max-w-lg mx-auto">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400"
                aria-hidden="true"
              />
              <Link href="/browse" className="block">
                <input
                  type="search"
                  placeholder="Search processes... e.g. register a business"
                  readOnly
                  className="w-full h-12 rounded-md bg-white shadow-sm border border-neutral-200 pl-11 pr-4 text-[15px] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
                  aria-label="Search guides"
                />
              </Link>
            </div>

            <p className="mt-4 text-[13px] text-neutral-400">
              {guideCards.length} verified guides and counting
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="max-w-[1200px] mx-auto px-4 py-8 desktop:py-10">
          <h2 className="text-[22px] desktop:text-[28px] font-bold text-neutral-900 mb-5">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 tablet:grid-cols-4 gap-3">
            {categories.map(({ name, icon: Icon, href }) => (
              <Link
                key={name}
                href={href}
                className="flex items-center gap-3 bg-white rounded-md border border-neutral-200 shadow-sm px-4 h-20 hover:shadow-md hover:-translate-y-px transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 group"
              >
                <div className="h-10 w-10 rounded-md bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                  <Icon className="h-5 w-5 text-primary-500" aria-hidden="true" />
                </div>
                <span className="text-[14px] font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors">
                  {name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular + Recent guides */}
        <section className="max-w-[1200px] mx-auto px-4 pb-8 desktop:pb-10">
          <div className="desktop:grid desktop:grid-cols-2 desktop:gap-8 space-y-8 desktop:space-y-0">
            {/* Popular guides */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[22px] desktop:text-[28px] font-bold text-neutral-900">
                  Popular Guides
                </h2>
                <Link
                  href="/browse"
                  className="flex items-center gap-1 text-[14px] text-primary-500 font-medium hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
                >
                  View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="space-y-3">
                {popularGuides.map((guide) => (
                  <GuideCard key={guide.id} guide={guide} />
                ))}
              </div>
            </div>

            {/* Recently updated */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[22px] desktop:text-[28px] font-bold text-neutral-900">
                  Recently Updated
                </h2>
                <Link
                  href="/browse"
                  className="flex items-center gap-1 text-[14px] text-primary-500 font-medium hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
                >
                  View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="space-y-3">
                {recentGuides.map((guide) => (
                  <GuideCard key={guide.id} guide={guide} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-primary-700 py-12 desktop:py-16">
          <div className="max-w-[600px] mx-auto px-4 text-center">
            <h2 className="text-[22px] desktop:text-[28px] font-bold text-white mb-3">
              Know a process? Share it.
            </h2>
            <p className="text-primary-100 text-body mb-6">
              Help thousands of people by documenting the real steps to complete a process.
              Your guide could save someone hours of frustration.
            </p>
            <Link href="/submit">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-primary-700 border-white hover:bg-primary-50 min-w-[180px]"
              >
                Submit a Guide
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 py-8 desktop:py-10">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-col tablet:flex-row items-center justify-between gap-4">
            <div className="text-center tablet:text-left">
              <p className="text-[20px] font-bold text-primary-700 mb-1">OpenSteps</p>
              <p className="text-[13px] text-neutral-500">
                Built by Tenacity Technologies Limited · Freetown, Sierra Leone
              </p>
            </div>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {['About', 'Contribute', 'API', 'Contact'].map((link) => (
                <Link
                  key={link}
                  href="#"
                  className="text-[13px] text-neutral-500 hover:text-neutral-900 transition-colors"
                >
                  {link}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-6 pt-6 border-t border-neutral-100 text-center text-[12px] text-neutral-400">
            © {new Date().getFullYear()} Tenacity Technologies Limited. Content licensed under CC BY-SA 4.0.
          </div>
        </div>
      </footer>

      <BottomTabBar />
    </div>
  )
}
