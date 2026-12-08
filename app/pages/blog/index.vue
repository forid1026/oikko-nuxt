<script setup lang="ts">
import type { PostItem } from '~/types/post'

usePageSeo({ title: 'ব্লগ', description: 'দান, স্বেচ্ছাসেবা ও ঐক্যের কাজ নিয়ে লেখা।' })

// lazy: পাতা আগে খোলে, লেখার তালিকা আসা পর্যন্ত skeleton
const { data, status } = await useLazyAsyncData('posts-all', () => apiGet<PostItem[]>('/blogs'))
const loading = computed(() => status.value === 'pending' && !data.value)
const posts = computed(() => (data.value ?? []) as PostItem[])
</script>

<template>
  <div>
    <PageHero title="ব্লগ" subtitle="দান, স্বেচ্ছাসেবা ও আমাদের কাজ নিয়ে লেখা।" :crumbs="[{ label: 'হোম', to: '/' }, { label: 'ব্লগ' }]" />
    <section class="section">
      <div class="container-page">
        <div v-if="loading" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="লেখা লোড হচ্ছে">
          <PostCardSkeleton v-for="n in 6" :key="n" />
        </div>
        <div v-else-if="posts.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <PostCard v-for="p in posts" :key="p.path" :post="p" />
        </div>
        <p v-else class="card p-8 text-center text-navy/75">প্রথম লেখা শীঘ্রই আসছে।</p>
      </div>
    </section>
  </div>
</template>
