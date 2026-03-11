import Link from 'next/link'
import TopNav from '@/components/layout/TopNav'
import BottomTabBar from '@/components/layout/BottomTabBar'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50 pb-16 desktop:pb-0">
      <TopNav />
      <main className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-[80px] font-bold text-neutral-200 leading-none mb-4" aria-hidden="true">404</p>
        <h1 className="text-[24px] font-bold text-neutral-900 mb-2">Guide not found</h1>
        <p className="text-body text-neutral-500 max-w-sm mb-8">
          This guide may have been archived or the URL may be incorrect.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          <Link href="/browse">
            <Button variant="secondary" className="min-w-0">Browse Guides</Button>
          </Link>
          <Link href="/">
            <Button className="min-w-0">Go Home</Button>
          </Link>
        </div>
      </main>
      <BottomTabBar />
    </div>
  )
}
