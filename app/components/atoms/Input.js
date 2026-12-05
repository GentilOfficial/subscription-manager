'use client'

import { forwardRef } from 'react'

const sizes = {
  md: 'px-4 py-2.5 rounded-[0.875rem] text-base focus:ring-2 focus:ring-primary font-medium',
  lg: 'px-4 py-3 rounded-[0.875rem] text-base focus:ring-2 focus:ring-primary/30 font-medium',
}

const variants = {
  default: 'bg-app-surface/90 dark:bg-app-bg-dark/90 border-[1.5px] border-slate-200/70 dark:border-white/12',
  elevated: 'bg-app-surface/90 dark:bg-app-surface-dark/90 border-[1.5px] border-slate-200/60 dark:border-white/12',
  bgInput:
    'bg-app-bg/90 dark:bg-app-surface-dark/90 border-[1.5px] border-slate-200/60 dark:border-white/12 shadow-inner',
}

const Input = forwardRef(({ className = '', size = 'md', variant = 'default', leftIcon, ...props }, ref) => {
  const baseStyles =
    'w-full text-app-text dark:text-app-text-dark focus:outline-none focus:border-primary transition-all placeholder:text-app-text-muted/50'
  const paddingAdjustment = leftIcon ? 'pl-9 pr-4' : ''

  return (
    <div className="relative w-full">
      {leftIcon && (
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-app-text-muted/60 font-semibold">
          {leftIcon}
        </span>
      )}
      <input
        ref={ref}
        className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${paddingAdjustment} ${className}`}
        {...props}
      />
    </div>
  )
})

Input.displayName = 'Input'

export default Input
