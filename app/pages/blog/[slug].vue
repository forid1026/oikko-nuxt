<script setup lang="ts">
import type { PostDetail, PostItem } from '~/types/post'

const route = useRoute()
const slug = String(route.params.slug)

// lazy: পাতা আগে খোলে, লেখা আসা পর্যন্ত skeleton
const { data: post, status, error } = await useLazyAsyncData(`post-${slug}`, () => apiGet<PostDetail>(`/blogs/${slug}`))
const notFound = () => createError({ statusCode: 404, statusMessage: 'লেখাটি পাওয়া যায়নি', fatal: true })
if (import.meta.server && (error.value || (status.value === 'success' && !post.value))) throw notFound()
watch(error, (e) => e && showError(notFound()))

const { data: all } = await useLazyAsyncData('posts-all', () => apiGet<PostItem[]>('/blogs'))
const list = computed(() => (all.value ?? []) as PostItem[])
const others = computed(() => list.value.filter((p) => p.path !== `/blog/${slug}`))
// পাশে সাম্প্রতিক ৪টি; নিচে বাকিগুলো থেকে, একই বিষয়ের লেখা আগে (লেখা কম হলে পাশেরগুলোই আবার)
const recent = computed(() => others.value.slice(0, 4))
const more = computed(() => {
  const rest = others.value.slice(4)
  const pool = rest.length >= 3 ? rest : others.value
  const same = (p: PostItem) => Number(p.topic === post.value?.topic)
  return [...pool].sort((a, b) => same(b) - same(a)).slice(0, 3)
})
// তালিকা নতুন থেকে পুরনো ক্রমে
const index = computed(() => list.value.findIndex((p) => p.path === `/blog/${slug}`))
const newer = computed(() => (index.value > 0 ? list.value[index.value - 1] : undefined))
const older = computed(() => (index.value >= 0 ? list.value[index.value + 1] : undefined))

const minutes = computed(() => {
  const words = (post.value?.content ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 180)).toLocaleString('bn-BD')
})

usePageSeo({
  title: () => post.value?.seo?.metaTitle || post.value?.title || 'ব্লগ',
  description: () => post.value?.seo?.metaDescription || post.value?.summary || '',
  image: () => post.value?.cover ?? undefined,
  path: `/blog/${slug}`,
})
</script>

<template>
  <DetailSkeleton v-if="!post" :hero="false" />
  <div v-else>
    <header class="bg-kantha border-b border-blue/10">
      <div class="container-page py-8 md:py-12">
        <Breadcrumb :items="[{ label: 'হোম', to: '/' }, { label: 'ব্লগ', to: '/blog' }, { label: post.title }]" />
        <span v-if="post.topic" class="mt-6 inline-block rounded-lg bg-blue px-3 py-1 text-sm font-semibold text-white">{{ post.topic }}</span>
        <h1 class="balance mt-3 max-w-4xl !text-3xl md:!text-5xl">{{ post.title }}</h1>
        <p class="mt-3 flex flex-wrap gap-x-3 text-navy/70">
          <time :datetime="post.publishedAt">{{ bnDate(post.publishedAt) }}</time>
          <span aria-hidden="true">•</span>
          <span>পড়তে {{ minutes }} মিনিট</span>
        </p>
        <span class="stitch mt-6 w-40" aria-hidden="true" />
      </div>
    </header>

    <div class="container-page grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <article class="min-w-0">
        <CoverImage v-if="post.cover" :src="post.cover" :alt="`${post.title} লেখার ছবি`" ratio="16 / 9" eager sizes="sm:100vw md:100vw lg:780px" class="rounded-3xl shadow-card" />
        <p class="mt-8 rounded-2xl border-l-4 border-green bg-surface p-5 text-xl text-navy/90">{{ post.summary }}</p>
        <div v-if="post.content" class="prose-oikko mt-6 text-lg" v-html="post.content" />

        <div class="mt-10 border-t border-blue/10 pt-6">
          <p class="mb-3 font-semibold">শেয়ার করুন</p>
          <ShareButtons :title="post.title" :path="post.path" />
        </div>

        <nav v-if="newer || older" class="mt-8 grid gap-4 sm:grid-cols-2" aria-label="আগের ও পরের লেখা">
          <NuxtLink v-if="older" :to="older.path" class="card card-hover p-4">
            <span class="flex items-center gap-2 text-sm text-navy/70"><AppIcon name="arrow-left" />আগের লেখা</span>
            <span class="mt-1 line-clamp-2 block font-semibold">{{ older.title }}</span>
          </NuxtLink>
          <NuxtLink v-if="newer" :to="newer.path" class="card card-hover p-4 text-right sm:col-start-2">
            <span class="flex items-center justify-end gap-2 text-sm text-navy/70">পরের লেখা<AppIcon name="arrow-right" /></span>
            <span class="mt-1 line-clamp-2 block font-semibold">{{ newer.title }}</span>
          </NuxtLink>
        </nav>
      </article>

      <aside class="space-y-6 lg:sticky lg:top-[calc(var(--header-h)+1rem)] lg:self-start">
        <div v-if="recent.length" class="card p-5">
          <h2 class="!text-xl">সাম্প্রতিক লেখা</h2>
          <ul class="mt-4 space-y-4">
            <li v-for="p in recent" :key="p.path">
              <NuxtLink :to="p.path" class="group flex gap-3">
                <CoverImage v-if="p.cover" :src="p.cover" alt="" ratio="1 / 1" sizes="80px" class="w-20 shrink-0 self-start rounded-xl" />
                <span class="min-w-0">
                  <span class="line-clamp-2 font-semibold leading-snug group-hover:text-blue">{{ p.title }}</span>
                  <time :datetime="p.publishedAt" class="mt-1 block text-sm text-navy/70">{{ bnDate(p.publishedAt) }}</time>
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="tile bg-blue p-6 text-center text-white">
          <span class="stitch-frame" aria-hidden="true" />
          <h2 class="!text-xl !text-white">আপনিও পাশে থাকুন</h2>
          <p class="mt-2 text-white/90">আপনার ছোট সহযোগিতা একটি পরিবারের বড় ভরসা হতে পারে।</p>
          <NuxtLink to="/donate" class="btn btn-donate mt-4">দান করুন</NuxtLink>
        </div>
      </aside>
    </div>

    <section v-if="more.length" class="section section-alt">
      <div class="container-page">
        <SectionHeading title="আরও পড়ুন" />
        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <PostCard v-for="p in more" :key="p.path" :post="p" />
        </div>
      </div>
    </section>
  </div>
</template>
