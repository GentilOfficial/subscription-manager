'use client'

import CalendarFeedSection from '@/app/components/organisms/CalendarFeedSection'
import ChangePasswordSection from '@/app/components/organisms/ChangePasswordSection'
import ProfileSection from '@/app/components/organisms/ProfileSection'
import { settings } from '@/app/config/content'

export default function SettingsPage() {
  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
        <header className="mb-7 md:mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-app-text dark:text-app-text-dark mb-2">
            {settings.heading}
          </h1>
          <p className="text-sm sm:text-base text-app-text-muted font-medium">{settings.subtitle}</p>
        </header>

        <div className="space-y-5 md:space-y-7">
          <ProfileSection />
          <ChangePasswordSection />
          <CalendarFeedSection />
        </div>
      </div>
    </>
  )
}
