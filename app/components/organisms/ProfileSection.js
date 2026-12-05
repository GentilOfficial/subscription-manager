'use client'

import Button from '@/app/components/atoms/Button'
import GlassCard from '@/app/components/atoms/GlassCard'
import Input from '@/app/components/atoms/Input'
import Label from '@/app/components/atoms/Label'
import Select from '@/app/components/atoms/Select'
import Spinner from '@/app/components/atoms/Spinner'
import { currencies, settings } from '@/app/config/content'
import { useAuthStore } from '@/stores/auth'
import { User } from 'lucide-react'
import { useState } from 'react'

export default function ProfileSection() {
  const { profile, isLoading } = useAuthStore()

  if (isLoading && !profile) {
    return (
      <GlassCard className="p-5 sm:p-6 animate-pulse">
        <div className="h-6 bg-app-text/10 rounded w-1/4 mb-3"></div>
        <div className="h-4 bg-app-text/5 rounded w-2/4"></div>
      </GlassCard>
    )
  }

  return <ProfileForm key={profile?.id ?? 'loading'} profile={profile} />
}

function ProfileForm({ profile }) {
  const { updateProfile } = useAuthStore()
  const [username, setUsername] = useState(profile?.username || '')
  const [currency, setCurrency] = useState(profile?.currency || 'EUR')
  const [isUpdating, setIsUpdating] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [success, setSuccess] = useState('')

  const handleUpdate = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccess('')

    if (username.length > 20) {
      setErrorMsg(settings.profile.errorTooLong)
      return
    }

    setIsUpdating(true)
    try {
      await updateProfile({ username, currency })
      setSuccess(settings.profile.successMsg)
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setErrorMsg(err.message || settings.profile.errorGeneric)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <GlassCard className="p-5 sm:p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 shrink-0 bg-app-text/5 dark:bg-white/5 rounded-xl flex items-center justify-center text-app-text dark:text-app-text-dark">
          <User className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-app-text dark:text-app-text-dark">
            {settings.profile.title}
          </h2>
          <p className="text-sm text-app-text-muted mt-1">{settings.profile.description}</p>
        </div>
      </div>

      <form onSubmit={handleUpdate} className="mt-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="mb-3">{settings.profile.usernameLabel}</Label>
            <Input
              type="text"
              variant="bgInput"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={settings.profile.usernamePlaceholder}
              maxLength={20}
            />
            <div className="flex justify-between px-2 pt-1 text-xs text-app-text-muted">
              <span>{settings.profile.usernameHint}</span>
              <span className={username.length === 20 ? 'text-red-500' : ''}>{username.length}/20</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="mb-3">{settings.profile.currencyLabel}</Label>
            <Select value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </Select>
            <p className="px-2 pt-1 text-xs text-app-text-muted">{settings.profile.currencyHint}</p>
          </div>
        </div>

        {errorMsg && (
          <div className="px-4 py-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 animate-in fade-in duration-300">
            {errorMsg}
          </div>
        )}

        {success && (
          <div className="px-4 py-3 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 rounded-xl text-sm font-semibold text-green-600 dark:text-green-400 animate-in fade-in duration-300">
            {success}
          </div>
        )}

        <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-white/10">
          <Button
            type="submit"
            disabled={
              isUpdating || (username === (profile?.username || '') && currency === (profile?.currency || 'EUR'))
            }
            className="w-full sm:w-auto transition-all flex items-center justify-center gap-2"
          >
            {isUpdating && <Spinner size="sm" />}
            {isUpdating ? settings.profile.updatingBtn : settings.profile.updateBtn}
          </Button>
        </div>
      </form>
    </GlassCard>
  )
}
