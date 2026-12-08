<script setup lang="ts">
import { categories } from '~/data/categories'
import { toLightboxItem, type GalleryItem } from '~/data/gallery'
import type { LightboxItem } from '~/types/project'

// হোমের ছবির গ্রিড: API থেকে শুধু প্রথম ৬টি ছবি (পুরো gallery নয়), ক্লিক করলে Lightbox।
const { data, status } = await useLazyAsyncData('home-gallery', () => apiGet<GalleryItem[]>('/gallery', { limit: 6 }))
const items = computed<LightboxItem[]>(() => (data.value ?? []).map(toLightboxItem))
const loading = computed(() => status.value === 'pending' && !data.value)
const { index, open, close, next, prev } = useLightbox(computed(() => items.value.length))
</script>

<template>
  <section v-if="loading || items.length" class="section" aria-labelledby="photos-title">
    <div class="container-page">
      <SectionHeading id="photos-title" title="ছবিসমূহ" />
      <ul v-if="loading" class="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4" aria-busy="true" aria-label="ছবি লোড হচ্ছে">
        <li v-for="n in 6" :key="n" aria-hidden="true"><div class="skeleton aspect-[4/3] w-full rounded-xl" /></li>
      </ul>
      <ul v-else class="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        <li v-for="(item, i) in items" :key="i">
          <button type="button" class="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl" :aria-label="`ছবিটি বড় করে দেখুন: ${item.alt}`" @click="open(i)">
            <CoverImage :src="item.src" :alt="item.alt" :category="item.category" ratio="4 / 3" />
          </button>
        </li>
      </ul>
      <div class="mt-8 text-center">
        <NuxtLink to="/gallery" class="btn btn-primary">আরও ছবি দেখুন <AppIcon name="arrow-right" :size="18" /></NuxtLink>
      </div>
      <Lightbox :items="items" :index="index" @close="close" @next="next" @prev="prev" />
    </div>
  </section>
</template>
