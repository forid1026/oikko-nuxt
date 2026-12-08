import type { MaybeRefOrGetter } from 'vue'
import { site } from '~/data/site'

interface PageSeo {
  /** স্থির লেখা, অথবা getter (() => ...) যদি ডাটা পরে আসে (lazy পেজ) */
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  /** og:image: /img/... বা পূর্ণ URL। না দিলে ডিফল্ট ছবি */
  image?: MaybeRefOrGetter<string | undefined>
  path?: string
  /** true হলে শিরোনামের শেষে "| ঐক্য" যোগ হবে না (হোম পেজের জন্য) */
  noSuffix?: boolean
  noindex?: boolean
}

/** প্রতি পেজের বাংলা title, description ও Facebook/og preview এক জায়গা থেকে সেট করে */
export function usePageSeo(o: PageSeo) {
  const route = useRoute()
  // NUXT_PUBLIC_SITE_URL দিলে সেটিই (যেমন ডেমো subdomain): শেয়ারের ছবির ঠিকানা পূর্ণ হতে হয়
  const base = ((useRuntimeConfig().public.siteUrl as string) || site.url).replace(/\/$/, '')
  const abs = (p: string) => (p.startsWith('http') ? p : `${base}${p}`)
  const title = computed(() => (o.noSuffix ? toValue(o.title) : `${toValue(o.title)} | ${site.name}`))
  const description = computed(() => toValue(o.description))
  const image = computed(() => abs(toValue(o.image) ?? site.ogImage))
  const url = abs(o.path ?? route.path)

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogImageAlt: title,
    ogSiteName: 'ঐক্য (Oikko)',
    ogLocale: 'bn_BD',
    ogUrl: url,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    robots: o.noindex ? 'noindex, nofollow' : undefined,
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
