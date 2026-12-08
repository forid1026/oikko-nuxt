import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

// content/{projects,blog}/*.md থেকে প্রতিটি লেখার রাউট: prerender ও sitemap দুটোতেই লাগে
const contentRoutes = ['projects', 'blog'].flatMap((dir) =>
  readdirSync(`content/${dir}`)
    .filter((f) => f.endsWith('.md'))
    .map((f) => `/${dir}/${f.replace(/\.md$/, '')}`),
)
// static ডেমো (npm run demo): API ছাড়া চলে, রাউটগুলো ডাটার কপি থেকে আসে
const staticDemo = process.env.NUXT_STATIC_DEMO === '1'
const snapshot = 'app/static-snapshot/data.json'
const demoRoutes = staticDemo && existsSync(snapshot)
  ? (({ projects, blogs }) => [...projects, ...blogs].map((i: { path: string }) => i.path))(JSON.parse(readFileSync(snapshot, 'utf8')))
  : []

// oikko-api (Laravel) এর ঠিকানা। লাইভে .env-এ NUXT_PUBLIC_API_BASE=https://api.example.com/v1 দিন
const apiBase = process.env.NUXT_PUBLIC_API_BASE || 'http://127.0.0.1:8000/v1'

const pageRoutes = ['/', '/about', '/projects', '/funds', '/gallery', '/blog', '/team', '/join', '/donate', '/contact', '/privacy', '/terms']

// Nuxt 4: সোর্স কোড app/ ফোল্ডারে; content/, public/, server/ থাকে প্রজেক্টের রুটে।
export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: true },
  // ডেমো build আলাদা ফোল্ডারে, যাতে চালু থাকা `npm run dev` নষ্ট না হয়
  ...(staticDemo ? { buildDir: '.nuxt-demo' } : {}),

  modules: ['@nuxt/image', '@nuxt/content', '@nuxtjs/sitemap'],

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: { apiBase: staticDemo ? '' : apiBase, staticDemo, siteUrl: process.env.NUXT_PUBLIC_SITE_URL || '' },
  },

  // পেজ বদলের সময় _payload.json নয়, সরাসরি API থেকে ডাটা আসে: পেজ সাথে সাথে খোলে (skeleton দেখায়),
  // আর অ্যাডমিনে বদলানো লেখা rebuild ছাড়াই দেখা যায়। প্রথম লোডের HTML তবুও prerender করা থাকে (SEO)।
  experimental: {
    payloadExtraction: false,
  },

  // Tailwind CSS v4 — PostCSS নয়, সরাসরি Vite প্লাগিন
  vite: {
    plugins: [tailwindcss()],
  },

  // @nuxtjs/sitemap ও og:url-এর জন্য
  // TODO: ডোমেইন চূড়ান্ত হলে নিশ্চিত করুন
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://oikko-awo.com',
    name: 'ঐক্য',
    defaultLocale: 'bn',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'bn' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'ঐক্য — মানবতার পাশে, ২০১৫ থেকে',
      meta: [
        ...(staticDemo ? [{ name: 'robots', content: 'noindex, nofollow' }] : []),
        { name: 'theme-color', content: '#064F80' },
        { property: 'og:site_name', content: 'ঐক্য (Oikko)' },
        { property: 'og:locale', content: 'bn_BD' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        // TODO: public/logo.png ফাইলটি আপনাকে বসাতে হবে
        { rel: 'icon', type: 'image/png', href: '/logo.png' },
        // মূল হরফ ও বাংলা অঙ্কের ছোট ফন্ট আগে থেকে লোড
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/hind-siliguri/hind-siliguri-400.woff2', crossorigin: 'anonymous' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/hind-siliguri/hind-siliguri-700.woff2', crossorigin: 'anonymous' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/noto-bengali-digits.woff2', crossorigin: 'anonymous' },
      ],
    },
  },

  image: {
    // ডেমোতে ছবি আগেই ছোট করা থাকে, তাই IPX লাগে না
    ...(staticDemo ? { provider: 'none' } : {}),
    format: ['webp'],
    quality: 80,
    // API থেকে আসা ছবি (storage/...) অপ্টিমাইজ করার অনুমতি
    domains: [...new Set([new URL(apiBase).host, new URL(apiBase).hostname, 'localhost:8000', '127.0.0.1:8000'])],
  },

  // [slug] পেজগুলো sitemap-এ যোগ করা (static রাউটগুলো আপনাআপনি আসে)
  sitemap: {
    urls: contentRoutes.map((loc) => ({ loc })),
    exclude: ['/404.html'],
  },

  // সম্পূর্ণ static সাইট: `npm run generate`
  nitro: {
    prerender: {
      crawlLinks: true, // /projects পেজের লিংক ধরে প্রতিটি /projects/<slug> তৈরি হবে
      failOnError: true,
      ignore: [/\?/], // /donate?fund=... এর মতো query-সহ লিংক আলাদা পেজ নয়
      routes: [...pageRoutes, ...(staticDemo ? demoRoutes : contentRoutes), '/404.html'],
    },
  },

  // /dev/font-test শুধু ডেভেলপমেন্টে যোগ হয় (NODE_ENV production হলে নয়, তাই generate-এ থাকে না)
  hooks: {
    'pages:extend'(pages) {
      if (process.env.NODE_ENV === 'production') return
      pages.push({
        name: 'dev-font-test',
        path: '/dev/font-test',
        file: fileURLToPath(new URL('./app/dev-pages/font-test.vue', import.meta.url)),
      })
    },
  },

  typescript: {
    strict: true,
    typeCheck: false, // `npm run typecheck` দিয়ে আলাদাভাবে চালান
  },
})
