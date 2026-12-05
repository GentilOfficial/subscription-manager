export default function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center p-5 sm:p-6 bg-app-surface/45 dark:bg-white/4 border-[1.5px] border-dashed border-slate-300/80 dark:border-white/12 rounded-[1.125rem] ${className}`}
    >
      {Icon && (
        <div className="w-12 h-12 mb-3 flex items-center justify-center rounded-xl bg-app-bg dark:bg-app-surface-dark text-app-text-muted dark:text-app-text-dark/50">
          <Icon className="w-6 h-6" />
        </div>
      )}
      {title && <h3 className="text-lg font-semibold text-app-text dark:text-app-text-dark mb-1.5">{title}</h3>}
      {description && <p className="text-sm text-app-text-muted mb-4 max-w-sm">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  )
}
