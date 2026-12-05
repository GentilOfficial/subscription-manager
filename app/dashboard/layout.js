'use client'

import Spinner from '@/app/components/atoms/Spinner'
import ThemeToggle from '@/app/components/molecules/ThemeToggle'
import { navbar } from '@/app/config/content'
import { useAuthStore } from '@/stores/auth'
import { LayoutDashboard, List, LogOut, Settings } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'

function LogoutButton() {
  const router = useRouter()
  const { signOut, user } = useAuthStore()

  const handleLogout = async () => {
    await signOut()
    router.push('/login')
  }

  return (
    <div className="flex items-center gap-1">
      {user?.email && (
        <span className="hidden lg:block text-xs font-semibold text-app-text-muted dark:text-app-text-dark/50 max-w-35 truncate px-2">
          {user.email}
        </span>
      )}
      <button
        onClick={handleLogout}
        title="Sign out"
        className="flex items-center justify-center sm:gap-1.5 p-2 sm:px-3 sm:py-2 text-sm font-bold tracking-wide rounded-full text-app-text-muted dark:text-app-text-dark/70 hover:text-accent-dark dark:hover:text-accent hover:bg-accent-muted transition-all active:scale-95"
      >
        <LogOut className="w-5 h-5 sm:w-4 sm:h-4" />
        <span className="hidden lg:block">{navbar.logout}</span>
      </button>
    </div>
  )
}

export default function DashboardLayout({ children }) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, isLoading } = useAuthStore()

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/login')
    }
  }, [user, isLoading, router])

  const getLinkClass = (path) => {
    const isActive = pathname === path
    const baseClass =
      'group flex items-center px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-bold tracking-tight rounded-full transition-all active:scale-95 whitespace-nowrap'
    const activeClass = 'bg-app-text text-app-bg dark:bg-app-text-dark dark:text-app-bg-dark shadow-md'
    const inactiveClass =
      'text-app-text-muted dark:text-app-text-dark/70 hover:text-app-text dark:hover:text-app-text-dark hover:bg-app-bg dark:hover:bg-white/10'
    return `${baseClass} ${isActive ? activeClass : inactiveClass}`
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-app-bg dark:bg-app-bg-dark">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" className="text-primary" />
          <p className="text-sm font-semibold text-app-text-muted">{navbar.loading}</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="flex flex-col min-h-screen bg-app-bg dark:bg-app-bg-dark text-app-text dark:text-app-text-dark font-sans selection:bg-primary-muted selection:text-primary">
      <div className="fixed top-3 md:top-6 left-0 right-0 z-60 flex justify-center px-3 sm:px-4 pointer-events-none">
        <div className="pointer-events-auto flex md:hidden w-full items-center justify-between rounded-2xl border border-slate-200/60 bg-app-surface/90 px-3 py-2 shadow-lg backdrop-blur-2xl dark:border-white/10 dark:bg-app-surface-dark/90">
          <Link href="/" aria-label={navbar.logoLabel} className="flex h-9 w-9 items-center justify-center">
            <Image
              src="/icon.svg"
              alt={navbar.logoLabel}
              width={1024}
              height={1024}
              className="h-full w-full rounded-full"
              priority
            />
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <LogoutButton />
          </div>
        </div>

        <nav
          aria-label="Main navigation"
          className="pointer-events-auto hidden md:flex items-center gap-1 sm:gap-2 p-1.5 bg-app-surface/80 dark:bg-app-surface-dark/80 backdrop-blur-2xl border border-slate-200/50 dark:border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)] max-w-full overflow-hidden"
        >
          <Link
            href="/"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 ml-0.5 mr-1 shrink-0 transition-transform active:scale-95"
          >
            <Image
              src="/icon.svg"
              alt={navbar.logoLabel}
              width={1024}
              height={1024}
              className="w-full h-full rounded-full"
              priority
            />
          </Link>

          <div className="w-px h-6 bg-app-text-muted/10 dark:bg-white/10 mx-0.5" />

          <Link href="/dashboard" className={getLinkClass('/dashboard')}>
            <LayoutDashboard className="w-5 h-5 md:mr-2" />
            <span className="hidden md:inline">{navbar.links.overview}</span>
          </Link>

          <Link href="/dashboard/subscriptions" className={getLinkClass('/dashboard/subscriptions')}>
            <List className="w-5 h-5 md:mr-2" />
            <span className="hidden md:inline">{navbar.links.subscriptions}</span>
          </Link>

          <Link href="/dashboard/settings" className={getLinkClass('/dashboard/settings')}>
            <Settings className="w-5 h-5 md:mr-2" />
            <span className="hidden md:inline">{navbar.links.settings}</span>
          </Link>

          <div className="w-px h-6 bg-app-text-muted/10 dark:bg-white/10 mx-0.5" />

          <div className="flex items-center gap-1 sm:gap-2 mr-0.5">
            <ThemeToggle />
            <LogoutButton />
          </div>
        </nav>
      </div>

      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-3 border-t border-slate-200/70 bg-app-surface/95 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-app-surface-dark/95 md:hidden"
      >
        {[
          { href: '/dashboard', label: navbar.links.overview, Icon: LayoutDashboard },
          { href: '/dashboard/subscriptions', label: navbar.links.subscriptions, Icon: List },
          { href: '/dashboard/settings', label: navbar.links.settings, Icon: Settings },
        ].map(({ href, label, Icon }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition-colors ${isActive ? 'text-primary' : 'text-app-text-muted dark:text-app-text-dark/65'}`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{label}</span>
            </Link>
          )
        })}
      </nav>

      <main className="relative w-full flex-1 overflow-hidden px-4 pt-24 pb-28 md:px-8 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  )
}
