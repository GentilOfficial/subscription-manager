'use client'

import ThemeToggle from '@/app/components/molecules/ThemeToggle'
import { landing } from '@/app/config/content'
import { useAuthStore } from '@/stores/auth'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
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
      <main className="flex-1 flex flex-col items-center justify-center p-4 pb-10 sm:p-6 relative overflow-hidden text-app-text dark:text-app-text-dark selection:bg-primary-muted selection:text-primary">
        <div className="relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="text-[5rem] sm:text-[7rem] md:text-[9rem] leading-[0.85] font-extrabold tracking-tighter mt-14 mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 mix-blend-normal text-app-text dark:text-app-text-dark">
            {landing.headingLine1} <br className="hidden sm:block" />
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent pb-4">
              {landing.headingHighlight}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-app-text-muted mb-7 max-w-xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            {landing.subtitle}
          </p>

          <div className="flex w-full flex-col sm:w-auto sm:flex-row gap-3 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
            <Link
              href="/login"
              className="min-h-11 px-5 py-2.5 bg-app-text dark:bg-app-text-dark hover:bg-primary dark:hover:bg-primary text-app-bg dark:text-app-bg-dark border border-transparent font-semibold rounded-xl text-sm transition-colors shadow-sm active:scale-[0.98] group flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              {landing.ctaPrimary}
              <span className="opacity-70">
                <ArrowRight className="size-4" />
              </span>
            </Link>
            <Link
              href="/login"
              className="min-h-11 px-5 py-2.5 bg-app-surface dark:bg-app-surface-dark border border-slate-200/70 dark:border-white/10 hover:border-primary/40 text-app-text dark:text-app-text-dark font-semibold rounded-xl text-sm transition-colors active:scale-[0.98] w-full sm:w-auto text-center"
            >
              {landing.ctaSecondary}
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
