'use client'

import GlassCard from '@/app/components/atoms/GlassCard'
import ThemeToggle from '@/app/components/molecules/ThemeToggle'
import { signup } from '@/app/config/content'
import { useAuthStore } from '@/stores/auth'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function SignUpPage() {
  const router = useRouter()
  const { user, isLoading } = useAuthStore()

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/dashboard')
    }
  }, [user, isLoading, router])

  return (
    <>
      <div className="absolute top-4 right-4 z-50 sm:top-5 sm:right-5">
        <ThemeToggle />
      </div>
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 relative overflow-x-hidden bg-app-bg dark:bg-app-bg-dark text-app-text dark:text-app-text-dark selection:bg-primary-muted selection:text-primary">
        <div className="relative z-10 w-full max-w-md py-8">
          <div className="text-center mb-7">
            <Link
              href="/"
              className="inline-block text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4"
            >
              {signup.brand}
            </Link>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">{signup.disabledHeading}</h2>
            <p className="text-sm sm:text-base text-app-text-muted">{signup.disabledSubtitle}</p>
          </div>
          <GlassCard className="p-5 sm:p-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <div className="text-center space-y-4">
              <p className="text-sm text-app-text-muted">{signup.contactMessage}</p>
              <Link
                href="/login"
                className="min-h-11 w-full flex items-center justify-center px-5 py-2.5 border border-brand-400/50 rounded-xl text-sm font-semibold text-white bg-primary hover:bg-primary-light transition-colors shadow-sm active:scale-[0.98]"
              >
                {signup.backToLogin}
              </Link>
            </div>
          </GlassCard>
        </div>
      </main>
    </>
  )
}
