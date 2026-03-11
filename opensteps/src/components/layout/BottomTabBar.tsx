'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Grid, PlusCircle, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const tabs = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/browse', label: 'Browse', icon: Grid },
  { href: '/submit', label: 'Submit', icon: PlusCircle },
  { href: '/profile', label: 'Profile', icon: User },
]

export default function BottomTabBar() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-neutral-200 desktop:hidden"
      aria-label="Bottom navigation"
    >
      <div className="flex h-14 pb-safe">
        {tabs.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex-1 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors min-h-[44px]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-inset',
                isActive ? 'text-primary-500' : 'text-neutral-400 hover:text-neutral-600'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                className={cn('h-5 w-5', href === '/submit' && !isActive && 'text-primary-500')}
                aria-hidden="true"
              />
              <span>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
