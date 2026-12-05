'use client'

import Button from '@/app/components/atoms/Button'
import BaseModal from '@/app/components/organisms/BaseModal'
import { settings } from '@/app/config/content'
import { AlertTriangle } from 'lucide-react'

export default function RevokeModal({ isOpen, onClose, onConfirm }) {
  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title={settings.calendarFeed.revokeModal.title} maxWidth="max-w-md">
      <div className="p-5 sm:p-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-12 h-12 bg-red-100 dark:bg-red-500/20 rounded-xl flex items-center justify-center text-red-500">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-app-text dark:text-app-text-dark">
            {settings.calendarFeed.revokeModal.heading}
          </h3>
          <p className="text-app-text-muted">{settings.calendarFeed.revokeConfirm}</p>

          <div className="flex flex-col sm:flex-row gap-3 w-full mt-4">
            <Button variant="subtle" onClick={onClose} className="flex-1 w-full justify-center">
              {settings.calendarFeed.revokeModal.cancelBtn}
            </Button>
            <Button
              variant="danger"
              onClick={onConfirm}
              className="flex-1 w-full bg-red-500 text-white hover:bg-red-600 border-transparent text-center justify-center"
            >
              {settings.calendarFeed.revokeModal.confirmBtn}
            </Button>
          </div>
        </div>
      </div>
    </BaseModal>
  )
}
