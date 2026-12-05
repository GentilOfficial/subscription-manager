'use client'

const variants = {
  primary: 'bg-primary hover:bg-primary-light text-white shadow-sm border-brand-400/50',
  secondary:
    'bg-app-text dark:bg-app-text-dark hover:bg-primary dark:hover:bg-primary text-white dark:text-app-bg-dark shadow-sm',
  ghost:
    'bg-app-surface/70 dark:bg-app-surface-dark/5 hover:bg-app-surface dark:hover:bg-app-surface-dark/10 text-app-text/70 dark:text-app-text-dark/70 hover:text-app-text dark:hover:text-app-text-dark border-slate-200/50 dark:border-white/10',
  danger:
    'bg-accent-muted hover:bg-accent/20 dark:bg-accent-muted dark:hover:bg-accent/20 text-accent-dark dark:text-accent',
  subtle:
    'bg-slate-100 hover:bg-slate-200 dark:bg-app-surface-dark/5 dark:hover:bg-app-surface-dark/10 text-app-text-muted dark:text-app-text-dark/50 hover:text-app-text dark:hover:text-app-text-dark',
}

const sizes = {
  sm: 'min-h-9 px-3 py-1.5 text-xs',
  md: 'min-h-10 px-4 py-2 text-sm',
  lg: 'min-h-11 px-5 py-2.5 text-sm',
}

export default function Button({ children, variant = 'primary', size = 'md', className = '', icon, ...props }) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-[0.875rem] transition-colors active:scale-[0.98] border-[1.5px] border-transparent disabled:opacity-50 disabled:cursor-not-allowed'

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  )
}
