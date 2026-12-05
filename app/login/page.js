'use client'

import Button from '@/app/components/atoms/Button'
import GlassCard from '@/app/components/atoms/GlassCard'
import Input from '@/app/components/atoms/Input'
import Label from '@/app/components/atoms/Label'
import Spinner from '@/app/components/atoms/Spinner'
import ThemeToggle from '@/app/components/molecules/ThemeToggle'
import { login } from '@/app/config/content'
import { useAuthStore } from '@/stores/auth'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function LoginPage() {
  const router = useRouter()
  const { signIn, user, isLoading } = useAuthStore()

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/dashboard')
    }
  }, [user, isLoading, router])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      await signIn(email, password)
      router.push('/dashboard')
    } catch (err) {
      setError(login.defaultError)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div className="absolute top-4 right-4 z-50 sm:top-5 sm:right-5">
        <ThemeToggle />
      </div>
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 relative overflow-x-hidden bg-app-bg dark:bg-app-bg-dark text-app-text dark:text-app-text-dark selection:bg-primary-muted selection:text-primary">
        <div className="relative z-10 w-full max-w-md py-8">
          <div className="text-center mb-7">
            <Link
              href="/"
              className="inline-block text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-4"
            >
              {login.brand}
            </Link>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">{login.heading}</h2>
            <p className="text-sm sm:text-base text-app-text-muted">{login.subtitle}</p>
          </div>
          <GlassCard className="p-5 sm:p-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              {error && (
                <div className="px-4 py-3 bg-accent-muted border border-accent/20 rounded-xl text-sm font-semibold text-accent-dark dark:text-accent animate-in fade-in duration-200">
                  {error}
                </div>
              )}
              <div>
                <Label htmlFor="email" className="mb-2">
                  {login.emailLabel}
                </Label>
                <Input
                  id="email"
                  type="email"
                  size="md"
                  variant="elevated"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={login.emailPlaceholder}
                />
              </div>
              <div>
                <Label htmlFor="password" className="mb-2">
                  {login.passwordLabel}
                </Label>
                <Input
                  id="password"
                  type="password"
                  size="md"
                  variant="elevated"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={login.passwordPlaceholder}
                />
              </div>
              <Button type="submit" disabled={isSubmitting} size="lg" className="w-full gap-3">
                {isSubmitting ? (
                  <>
                    <Spinner size="sm" />
                    {login.submittingButton}
                  </>
                ) : (
                  login.submitButton
                )}
              </Button>
            </form>
            <div className="flex flex-col gap-3 mt-5 relative z-10">
              <p className="text-center text-sm text-app-text-muted font-medium">
                {login.noAccount}{' '}
                <Link
                  href="/signup"
                  className="font-bold text-primary dark:text-primary-light hover:text-primary-light transition-colors"
                >
                  {login.signUpLink}
                </Link>
              </p>
            </div>
          </GlassCard>
        </div>
      </main>
    </>
  )
}
