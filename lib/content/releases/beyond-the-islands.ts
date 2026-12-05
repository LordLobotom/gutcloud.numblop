import { locales, type Locale } from '@/lib/i18n/locales'
import { APP_STORE_URL } from '@/lib/links'
import type { Article, Section } from '../types'
import translations from './beyond-the-islands.json'

export const beyondTheIslandsId = 'beyond-the-islands' as const
const announcementDate = '2026-12-02'
const releaseDate = '2026-12-12'

function localizedReleaseDate(locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(releaseDate))
}

export function getBeyondTheIslandsAvailability(locale: Locale): string {
  return translations[locale].platform.replace('{date}', localizedReleaseDate(locale))
}

function createArticle(locale: Locale): Article {
  const { slug, title, summary, releaseLabel, intro, outro, sections } = translations[locale]
  const date = localizedReleaseDate(locale)
  const [platform, ...features]: Section[] = sections
  const titleWithBrand = `Numblop – ${title}`

  return {
    id: beyondTheIslandsId,
    slug,
    title: titleWithBrand,
    metaTitle: `${titleWithBrand} · iOS`,
    metaDescription: `iOS · ${date}. ${summary}`,
    linkLabel: title,
    excerpt: summary,
    image: {
      src: '/screenshots/numblop-beyond-the-islands.webp',
      alt: titleWithBrand,
      width: 1672,
      height: 941,
    },
    intro,
    outro: outro.map((paragraph) => paragraph.replace('{date}', date)),
    published: announcementDate,
    updated: announcementDate,
    release: { date: releaseDate, label: releaseLabel, displayDate: date },
    takeaways: [],
    sections: [
      {
        ...platform,
        blocks: platform.blocks.map((block) =>
          'p' in block ? { p: block.p.replace('{date}', date) } : block,
        ),
        externalLink: { href: APP_STORE_URL, label: 'App Store' },
      },
      ...features,
    ],
  }
}

export const beyondTheIslandsArticles = Object.fromEntries(
  locales.map((locale) => [locale, createArticle(locale)]),
) as Record<Locale, Article>
