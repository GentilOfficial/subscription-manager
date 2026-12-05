'use client'

import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export default function BaseModal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg', showCloseButton = true }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && isOpen) {
      const originalStyle = window.getComputedStyle(document.body).overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = originalStyle
      }
    }
  }, [isOpen, mounted])

  if (!mounted || !isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5">
      <div className="absolute inset-0 backdrop-blur-2xl animate-in fade-in duration-300" onClick={onClose}></div>

      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] flex flex-col bg-app-bg/95 dark:bg-app-surface-dark/95 border-[1.5px] border-slate-200/75 dark:border-white/12 rounded-[1.125rem] shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10`}
      >
        {(title || showCloseButton) && (
          <div className="px-5 py-4 border-b border-slate-200/50 dark:border-white/5 flex justify-between items-center bg-app-surface/50 dark:bg-white/5 shrink-0">
            {title && (
              <h2 className="text-lg font-semibold tracking-tight text-app-text dark:text-app-text-dark">{title}</h2>
            )}

            {showCloseButton && (
              <button
                onClick={onClose}
                aria-label="Close dialog"
                className="min-h-10 min-w-10 flex items-center justify-center text-app-text-muted hover:text-app-text dark:hover:text-app-text-dark bg-app-bg hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
