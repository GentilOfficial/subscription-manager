import GlassCard from '@/app/components/atoms/GlassCard'
import { blocks } from '@/app/config/content'
import { useAuthStore } from '@/stores/auth'
import Link from 'next/link'

export default function JumboBlock({ stats }) {
  const { getCurrencySymbol } = useAuthStore()
  return (
    <GlassCard className="md:col-span-6 lg:col-span-8 p-4 sm:p-5 md:p-6">
      <div className="flex flex-col h-full justify-between">
        <h3 className="text-sm sm:text-base font-semibold text-app-text-muted mb-5 sm:mb-8">{blocks.jumbo.title}</h3>
        <div>
          <p className="text-[2.5rem] sm:text-5xl lg:text-6xl leading-none font-bold tracking-tight text-app-text dark:text-app-text-dark">
            <span className="text-primary pr-1 sm:pr-2">{getCurrencySymbol()}</span>
            {stats.totalMonthly.toFixed(0)}
            <span className="text-xl sm:text-4xl text-app-text-muted/40">
              .{stats.totalMonthly.toFixed(2).split('.')[1]}
            </span>
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="bg-primary-muted text-primary px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm border border-primary/20 shadow-sm">
              {blocks.jumbo.activeServices(stats.activeCount)}
            </div>
            <Link
              href="/dashboard/subscriptions"
              className="text-app-text-muted font-semibold text-sm hover:text-app-text dark:hover:text-app-text-dark flex items-center gap-1 transition-colors"
            >
              {blocks.jumbo.viewAll} <span className="text-lg">→</span>
            </Link>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}
