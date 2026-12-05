import Badge from '@/app/components/atoms/Badge'
import GlassCard from '@/app/components/atoms/GlassCard'
import SubscriptionIcon from '@/app/components/atoms/SubscriptionIcon'
import { blocks } from '@/app/config/content'
import { useAuthStore } from '@/stores/auth'
import { ArrowRight, Calendar } from 'lucide-react'

import { getDaysRemaining, getNextRenewalDate } from '@/app/utils/dateUtils'

export default function SubscriptionCard({ sub, onClick }) {
  const { getCurrencySymbol } = useAuthStore()
  const nextRenewalDate = getNextRenewalDate(sub.renewalDate, sub.interval)
  const daysRemaining = getDaysRemaining(nextRenewalDate)

  return (
    <GlassCard
      className="p-4 sm:p-5 cursor-pointer hover:border-primary/30 active:scale-[0.99] group transition-colors duration-200"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <SubscriptionIcon name={sub.name} color={sub.color} className="w-12 h-12 rounded-xl" />
        <div className="flex flex-col items-end gap-2">
          <Badge showDot>{sub.status}</Badge>
        </div>
      </div>

      <div className="mb-5">
        <h3 className="text-lg font-semibold tracking-tight text-app-text dark:text-app-text-dark group-hover:text-primary dark:group-hover:text-primary-light transition-colors">
          {sub.name}
        </h3>
        <p className="text-xs font-medium text-app-text-muted uppercase mt-0.5">{sub.category}</p>
      </div>

      <div className="mt-auto pt-4 border-t border-slate-200/50 dark:border-white/10 flex items-end justify-between">
        <div>
          <p className="text-2xl sm:text-3xl leading-none font-bold tracking-tight text-app-text dark:text-app-text-dark mb-1 whitespace-nowrap">
            <span className="text-base text-primary mr-0.5">{getCurrencySymbol()}</span>
            {Number(sub.price).toFixed(2)}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 mt-2 text-xs font-medium text-app-text-muted">
            <span>{sub.interval}</span>
            {sub.renewalDate && (
              <>
                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-white/20"></span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {nextRenewalDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                {daysRemaining !== null && daysRemaining >= 0 && daysRemaining <= 7 && (
                  <span
                    className={`text-[10px] font-bold uppercase tracking-tighter px-2 py-0.5 rounded-md border ${
                      daysRemaining === 0
                        ? 'bg-accent/10 text-accent-dark border-accent/20 animate-pulse'
                        : daysRemaining > 0 && daysRemaining <= 7
                          ? 'bg-primary/10 text-primary border-primary/20'
                          : 'bg-app-bg dark:bg-white/5 text-app-text-muted border-slate-200/50 dark:border-white/10'
                    }`}
                  >
                    {daysRemaining === 0 ? blocks.accent.today : blocks.accent.days(daysRemaining)}
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        <div className="w-8 h-8 rounded-lg bg-app-bg dark:bg-app-surface-dark/50 flex items-center justify-center text-app-text-muted/50 group-hover:bg-primary group-hover:text-white transition-colors">
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </GlassCard>
  )
}
