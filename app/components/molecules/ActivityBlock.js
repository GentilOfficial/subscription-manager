import GlassCard from '@/app/components/atoms/GlassCard'
import SubscriptionIcon from '@/app/components/atoms/SubscriptionIcon'
import { blocks } from '@/app/config/content'
import { useAuthStore } from '@/stores/auth'
import { Calendar } from 'lucide-react'
import Link from 'next/link'

export default function ActivityBlock({ subscriptions }) {
  const { getCurrencySymbol } = useAuthStore()
  return (
    <GlassCard className="md:col-span-6 lg:col-span-5 p-5 sm:p-6 md:p-7">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-semibold tracking-tight text-app-text dark:text-app-text-dark">
          {blocks.activity.title}
        </h2>
        <Link
          href="/dashboard/subscriptions"
          aria-label={blocks.jumbo.viewAll}
          className="w-9 h-9 rounded-lg bg-app-bg dark:bg-app-surface-dark flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer border border-slate-200/50 dark:border-white/10"
        >
          +
        </Link>
      </div>

      <div className="flex-1 flex flex-col gap-3 overflow-y-auto pr-1 custom-scrollbar max-h-[300px]">
        {subscriptions.length > 0 ? (
          subscriptions.slice(0, 5).map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between group cursor-pointer p-1.5 rounded-xl hover:bg-app-bg dark:hover:bg-app-surface-dark/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <SubscriptionIcon name={item.name} color={item.color} className="w-10 h-10 rounded-xl shrink-0" />
                <div>
                  <p className="font-bold text-app-text dark:text-app-text-dark line-clamp-1">{item.name}</p>
                  <p className="text-xs font-semibold text-app-text-muted">{item.interval}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-app-text dark:text-app-text-dark">
                  {item.price}
                  {getCurrencySymbol()}
                </p>
                <div className="flex flex-col items-end gap-1 mt-1">
                  <p
                    className={`text-[10px] font-bold uppercase tracking-wider ${item.status === 'Active' ? 'text-primary' : 'text-app-text-muted/50'}`}
                  >
                    {item.status}
                  </p>
                  <p className="text-[10px] font-bold text-app-text-muted flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" />
                    {new Date(item.lastPaidDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-app-text-muted font-medium text-center py-10">{blocks.activity.empty}</div>
        )}
      </div>
    </GlassCard>
  )
}
