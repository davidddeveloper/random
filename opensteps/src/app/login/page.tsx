'use client'

import { useState } from 'react'
import Link from 'next/link'
import TopNav from '@/components/layout/TopNav'
import BottomTabBar from '@/components/layout/BottomTabBar'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { cn } from '@/lib/utils'

type Tab = 'login' | 'signup'

export default function LoginPage() {
  const [tab, setTab] = useState<Tab>('login')

  return (
    <div className="min-h-screen bg-neutral-50 pb-16 desktop:pb-0">
      <TopNav />
      <main className="flex items-start justify-center px-4 py-10">
        <div className="w-full max-w-[400px]">
          <div className="text-center mb-6">
            <h1 className="text-[24px] font-bold text-neutral-900 mb-1">
              {tab === 'login' ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="text-body text-neutral-500">
              {tab === 'login'
                ? 'Log in to submit guides and leave reviews.'
                : 'Join the OpenSteps community.'}
            </p>
          </div>

          {/* Tab toggle */}
          <div className="flex bg-neutral-100 rounded-md p-1 mb-5">
            {(['login', 'signup'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  'flex-1 h-9 rounded text-[14px] font-medium transition-colors capitalize',
                  tab === t
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-700'
                )}
              >
                {t === 'login' ? 'Log In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-lg border border-neutral-200 shadow-sm p-5 space-y-4">
            {tab === 'signup' && (
              <Input label="Username" placeholder="your_username" type="text" />
            )}
            <Input label="Email or Phone" placeholder="email@example.com or +232..." type="text" />
            <Input label="Password" placeholder="••••••••" type="password" />

            {tab === 'login' && (
              <div className="text-right">
                <Link href="#" className="text-[13px] text-primary-500 hover:text-primary-700">
                  Forgot password?
                </Link>
              </div>
            )}

            <Button className="w-full">
              {tab === 'login' ? 'Log In' : 'Create Account'}
            </Button>

            <p className="text-[12px] text-neutral-500 text-center">
              By signing up you agree to our{' '}
              <Link href="#" className="text-primary-500 underline">Terms</Link> and{' '}
              <Link href="#" className="text-primary-500 underline">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </main>
      <BottomTabBar />
    </div>
  )
}
