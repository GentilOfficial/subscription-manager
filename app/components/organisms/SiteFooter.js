'use client'

import { footer } from '@/app/config/content'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function SiteFooter() {
  const pathname = usePathname()
  const hasMobileDashboardNav = pathname === '/dashboard' || pathname.startsWith('/dashboard/')

  return (
    <div
      className={`mt-auto ${hasMobileDashboardNav ? 'pb-[calc(4.5rem+max(0.5rem,env(safe-area-inset-bottom)))] md:pb-6' : 'pb-6'} pt-10 flex justify-center px-4 relative z-50`}
    >
      <footer className="flex items-center gap-4 sm:gap-6 px-6 py-3 bg-app-surface/70 dark:bg-app-surface-dark/70 backdrop-blur-2xl border border-slate-200/50 dark:border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
        <Link href="/policies/privacy" className="text-sm font-semibold text-app-text-muted dark:text-white/60 hover:text-primary">
          {footer.privacyPolicy}
        </Link>
        <div className="w-px h-4 bg-app-text-muted/20 dark:bg-white/10" />
        <Link href="/policies/cookies" className="text-sm font-semibold text-app-text-muted dark:text-white/60 hover:text-primary">
          {footer.cookiePolicy}
        </Link>
      </footer>
    </div>
  )
}
