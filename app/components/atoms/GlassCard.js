'use client'

export default function GlassCard({ children, className = '', ...props }) {
  return (
    <div
      className={`bg-app-surface/75 dark:bg-app-surface-dark/65 backdrop-blur-xl border-[1.5px] border-slate-200/75 dark:border-white/12 rounded-[1.125rem] shadow-sm dark:shadow-black/10 relative overflow-hidden group transition-colors duration-200 ${className}`}
      {...props}
    >
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  )
}
