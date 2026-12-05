import GlassCard from '@/app/components/atoms/GlassCard'
import MarkedText from '@/app/components/molecules/MarkedText'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function PolicySection({ policy }) {
  return (
    <>
      <Link
        href="/"
        className="inline-flex items-center gap-2 mb-8 text-app-text-muted hover:text-primary transition-colors font-semibold active:scale-95"
      >
        <ArrowLeft className="w-4 h-4" />
        {policy.backHome}
      </Link>

      <GlassCard className="p-5 sm:p-7">
        <header className="mb-7 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight pb-3 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            {policy.title}
          </h1>
          <p className="text-sm font-semibold text-app-text-muted uppercase tracking-widest">{policy.lastUpdated}</p>
        </header>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-app-text/90 dark:text-app-text-dark/90">
          {policy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold mb-2 text-app-text dark:text-app-text-dark">{section.heading}</h2>
              <MarkedText text={section.content} />
            </section>
          ))}
        </div>
      </GlassCard>
    </>
  )
}
