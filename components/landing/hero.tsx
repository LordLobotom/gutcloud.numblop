'use client'

import Image from 'next/image'
import { ArrowRight, Ghost, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PlatformButtons } from '@/components/landing/platform-buttons'
import type { ContentImage } from '@/lib/content'
import type { Dictionary } from '@/lib/i18n/dictionary'
import { cn } from '@/lib/utils'

const HALLOWEEN_START = Date.parse('2026-10-23T00:00:00Z')
const HALLOWEEN_END = Date.parse('2026-11-08T00:00:00Z')

export function Hero({
  dict,
  halloween,
  update,
}: {
  dict: Dictionary
  update: { href: string; label: string; image?: ContentImage }
  halloween: { href: string; label: string }
}) {
  // The landing page is a static export, so the browser owns the short-lived
  // campaign window. The normal hero is the safe server-rendered default and
  // returns automatically after the promotion without requiring a redeploy.
  const [showHalloween, setShowHalloween] = useState(false)

  useEffect(() => {
    function updateSeason() {
      const now = Date.now()
      setShowHalloween(now >= HALLOWEEN_START && now < HALLOWEEN_END)
    }

    updateSeason()
    const interval = window.setInterval(updateSeason, 60 * 60 * 1000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      className={cn(
        'relative overflow-hidden transition-colors duration-500',
        showHalloween &&
          'border-b border-orange-300/50 bg-gradient-to-b from-orange-50/90 via-purple-50/40 to-background dark:border-orange-900/40 dark:from-[#211226] dark:via-[#18101f] dark:to-background',
      )}
    >
      {showHalloween && (
        <div
          aria-hidden="true"
          className="halloween-hero-background pointer-events-none absolute inset-0 bg-cover bg-center opacity-80"
        />
      )}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-500',
          showHalloween
            ? 'bg-[radial-gradient(circle_at_18%_25%,rgba(249,115,22,0.2),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(126,34,206,0.22),transparent_32%)]'
            : 'bg-[radial-gradient(ellipse_at_top,_color-mix(in_srgb,var(--primary)_18%,transparent),transparent_60%)]',
        )}
      />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-20 text-center sm:py-28">
        {/* WebP, and the width/height are the real intrinsic sizes: the
            wordmark used to declare 320x213 against a 640x158 file, so the
            browser reserved the wrong box and the hero shifted on load. */}
        <Image
          src={
            showHalloween
              ? '/posts/halloween-numblop.webp'
              : '/numblop-mascot.webp'
          }
          alt=""
          width={showHalloween ? 768 : 440}
          height={showHalloween ? 768 : 463}
          priority
          sizes={
            showHalloween
              ? '(min-width: 640px) 16.5rem, 13.5rem'
              : '(min-width: 640px) 10rem, 8rem'
          }
          className={cn(
            '-mb-2 h-auto drop-shadow-xl transition-all duration-500',
            showHalloween
              ? 'w-[13.5rem] sm:w-[16.5rem]'
              : 'w-32 sm:w-40',
          )}
        />
        <Image
          src="/numblop-wordmark.webp"
          alt="Numblop"
          width={640}
          height={158}
          priority
          sizes="(min-width: 640px) 18rem, 14rem"
          className="h-auto w-56 sm:w-72"
        />
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          {dict.hero.slogan}
        </p>
        {showHalloween && (
          <a
            href={halloween.href}
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/70 bg-orange-100/90 px-4 py-1 text-sm font-semibold text-orange-950 shadow-xs transition-colors hover:bg-orange-200 focus-visible:ring-[3px] focus-visible:ring-orange-500/40 focus-visible:outline-none dark:border-orange-700/70 dark:bg-orange-950/80 dark:text-orange-100 dark:hover:bg-orange-900"
          >
            <Ghost className="size-4" aria-hidden="true" />
            {halloween.label}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
          {dict.hero.tagline}
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          {dict.hero.shortDescription}
        </p>
        <div id="get" className="flex w-full scroll-mt-20 justify-center">
          <PlatformButtons dict={dict} />
        </div>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          {dict.hero.privacy}
        </p>
        <a
          href={update.href}
          className="w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors hover:border-accent/60 hover:bg-secondary focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {update.image && (
            <Image
              src={update.image.src}
              alt=""
              width={update.image.width}
              height={update.image.height}
              sizes="(min-width: 416px) 384px, calc(100vw - 32px)"
              className="h-auto w-full"
            />
          )}
          <span className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold">
            {update.label}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  )
}
