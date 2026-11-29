<script setup lang="ts">
import type { PostItem } from '~/types/post'

usePageSeo({ title: 'ব্লগ', description: 'দান, স্বেচ্ছাসেবা ও ঐক্যের কাজ নিয়ে লেখা।' })

const { data } = await useAsyncData('posts-all', () => queryCollection('posts').order('publishedAt', 'DESC').all())
const posts = computed(() => (data.value ?? []) as PostItem[])
</script>

<template>
  <div>
    <PageHero title="ব্লগ" subtitle="দান, স্বেচ্ছাসেবা ও আমাদের কাজ নিয়ে লেখা।" :crumbs="[{ label: 'হোম', to: '/' }, { label: 'ব্লগ' }]" />
    <section class="section">
      <div class="container-page">
        <div v-if="posts.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <PostCard v-for="p in posts" :key="p.path" :post="p" />
        </div>
        <p v-else class="card p-8 text-center text-navy/75">প্রথম লেখা শীঘ্রই আসছে।</p>
      </div>
    </section>
    <NewsletterBand />
  </div>
</template>
