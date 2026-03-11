'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, Menu, X, Bell } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

export default function TopNav() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/browse', label: 'Browse' },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 h-14 desktop:h-16 flex items-center gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="text-[20px] font-bold text-primary-700 shrink-0 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-none rounded"
          >
            OpenSteps
          </Link>

          {/* Desktop search */}
          <div className="hidden desktop:flex flex-1 max-w-md mx-auto">
            <div className="relative w-full">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search processes..."
                className="w-full h-10 rounded-md bg-neutral-100 border border-neutral-200 pl-9 pr-4 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
              />
            </div>
          </div>

          {/* Desktop nav links */}
          <nav className="hidden desktop:flex items-center gap-6 ml-2" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded px-1',
                  pathname === link.href
                    ? 'text-primary-700'
                    : 'text-neutral-600 hover:text-neutral-900'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="ml-auto flex items-center gap-2">
            {/* Mobile search icon */}
            <button
              className="desktop:hidden h-10 w-10 flex items-center justify-center text-neutral-600 hover:text-neutral-900 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Notifications */}
            <button
              className="h-10 w-10 flex items-center justify-center text-neutral-600 hover:text-neutral-900 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 relative"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger" aria-hidden="true" />
            </button>

            {/* Submit CTA */}
            <Link href="/submit" className="hidden tablet:block">
              <Button size="sm">+ Submit Guide</Button>
            </Link>

            {/* Login */}
            <Link href="/login" className="hidden desktop:block">
              <Button variant="secondary" size="sm" className="min-w-0">
                Log in
              </Button>
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="desktop:hidden h-10 w-10 flex items-center justify-center text-neutral-600 hover:text-neutral-900 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 desktop:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer */}
          <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-lg flex flex-col">
            <div className="flex items-center justify-between px-4 py-4 border-b border-neutral-200">
              <span className="text-[18px] font-bold text-primary-700">OpenSteps</span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="h-10 w-10 flex items-center justify-center text-neutral-600 hover:text-neutral-900 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 border-b border-neutral-100">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  placeholder="Search processes..."
                  className="w-full h-11 rounded-md bg-neutral-100 border border-neutral-200 pl-9 pr-4 text-[14px] placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <nav className="flex-1 p-4 space-y-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className={cn(
                    'block px-3 py-2.5 rounded-md text-[15px] font-medium transition-colors',
                    pathname === link.href
                      ? 'text-primary-700 bg-primary-50'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/submit"
                onClick={() => setDrawerOpen(false)}
                className="block px-3 py-2.5 rounded-md text-[15px] font-medium text-neutral-700 hover:bg-neutral-100 transition-colors"
              >
                Submit Guide
              </Link>
              <Link
                href="/login"
                onClick={() => setDrawerOpen(false)}
                className="block px-3 py-2.5 rounded-md text-[15px] font-medium text-neutral-700 hover:bg-neutral-100 transition-colors"
              >
                Log in / Sign up
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
