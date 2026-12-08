<script setup lang="ts">
import { categories, categoryOrder, type ProjectCategory } from '~/data/categories'
import { toLightboxItem, type GalleryItem } from '~/data/gallery'
import type { LightboxItem } from '~/types/project'

usePageSeo({
  title: 'গ্যালারি',
  description: 'ঐক্যের বিভিন্ন কাজের ছবি: খাদ্য বিতরণ, বৃত্তি, বস্ত্র, দুর্যোগে সহায়তা, বৃক্ষরোপণ ও আরও অনেক কিছু।',
})

// ছবি অনেক হতে পারে, তাই API থেকে পাতা ধরে আনা হয় (প্রতি পাতায় PER_PAGE-টি), ক্যাটাগরি বদলালে নতুন করে।
const PER_PAGE = 24
type GalleryPage = { data: GalleryItem[]; meta: { current_page: number; last_page: number; total: number } }

const active = ref<'all' | ProjectCategory>('all')
const tabs = computed(() => [{ key: 'all' as const, label: 'সব' }, ...categoryOrder.map((k) => ({ key: k, label: categories[k].label }))])

const fetchPage = (page: number) =>
  apiFetch<GalleryPage>('/gallery', {
    query: { per_page: PER_PAGE, page, category: active.value === 'all' ? undefined : active.value },
  })

// lazy: পাতা আগে খোলে, ছবির তালিকা আসা পর্যন্ত skeleton (prerender/SSR-এ ডাটা আগেই থাকে)
const { data: first, status } = await useLazyAsyncData(() => `gallery-${active.value}`, () => fetchPage(1), { watch: [active] })

// "আরও ছবি" চাপলে আনা পরের পাতাগুলো
const extra = ref<GalleryItem[]>([])
const page = ref(1)
const loadingMore = ref(false)
watch(active, () => {
  extra.value = []
  page.value = 1
})

const loading = computed(() => status.value === 'pending' && !first.value)
const total = computed(() => first.value?.meta.total ?? 0)
const items = computed<LightboxItem[]>(() => [...(first.value?.data ?? []), ...extra.value].map(toLightboxItem))

async function more() {
  if (loadingMore.value) return
  loadingMore.value = true
  try {
    const res = await fetchPage(page.value + 1)
    extra.value.push(...res.data)
    page.value = res.meta.current_page
  } finally {
    loadingMore.value = false
  }
}
</script>

<template>
  <div>
    <PageHero
      title="গ্যালারি"
      subtitle="ছবিতে আমাদের পথচলা। যেকোনো ছবিতে ক্লিক করলে বড় করে দেখতে পাবেন।"
      :crumbs="[{ label: 'হোম', to: '/' }, { label: 'গ্যালারি' }]"
    />

    <section class="section">
      <div class="container-page">
        <div class="mb-8 flex flex-wrap gap-2" role="group" aria-label="ক্যাটাগরি অনুযায়ী ছবি">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            type="button"
            class="rounded-full border-2 px-4 py-2 font-medium transition-colors duration-200"
            :class="active === tab.key ? 'border-blue bg-blue text-white' : 'border-blue/20 bg-white text-navy hover:border-blue'"
            :aria-pressed="active === tab.key"
            @click="active = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>

        <GallerySkeleton v-if="loading" />
        <GalleryGrid v-else-if="items.length" :key="active" :items="items" :total="total" :loading-more="loadingMore" @more="more" />
        <p v-else class="card p-8 text-center text-navy/75">এই ক্যাটাগরিতে এখনো ছবি নেই।</p>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
