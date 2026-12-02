import { PlatformButtons } from '@/components/landing/platform-buttons'
import type { Dictionary } from '@/lib/i18n/dictionary'

export function ClosingCta({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-secondary/40 py-16 sm:py-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 text-center">
        <h2 className="text-2xl font-semibold sm:text-3xl">
          {dict.download.bottomHeading}
        </h2>
        <PlatformButtons dict={dict} />
      </div>
    </section>
  )
}
