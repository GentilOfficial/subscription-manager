'use client'

import { ChevronDown } from 'lucide-react'
import { forwardRef } from 'react'

const Select = forwardRef(({ children, className = '', ...props }, ref) => {
  return (
    <div className="relative w-full">
      <select
        ref={ref}
        className={`w-full min-h-11 px-4 py-2.5 bg-app-surface/90 dark:bg-app-bg-dark/90 border-[1.5px] border-slate-200/70 dark:border-white/12 rounded-[0.875rem] text-base text-app-text dark:text-app-text-dark focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors appearance-none font-medium cursor-pointer text-center sm:text-left pr-10 ${className}`}
        {...props}
      >
        {children}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-app-text-muted">
        <ChevronDown className="h-4 w-4" />
      </div>
    </div>
  )
})

Select.displayName = 'Select'

export default Select
