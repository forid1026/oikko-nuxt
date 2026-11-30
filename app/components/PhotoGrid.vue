<script setup lang="ts">
import { categories } from '~/data/categories'
import { gallery } from '~/data/gallery'
import type { LightboxItem } from '~/types/project'

// হোমের ছবির গ্রিড: সমান আকারের ৬টি ছবি, ক্লিক করলে Lightbox।
const items: LightboxItem[] = gallery.slice(0, 6).map((g) => ({ src: g.src, alt: g.alt, caption: g.caption, width: g.width, height: g.height, category: g.category }))
const { index, open, close, next, prev } = useLightbox(ref(items.length))
</script>

<template>
  <section v-if="items.length" class="section" aria-labelledby="photos-title">
    <div class="container-page">
      <SectionHeading id="photos-title" title="ছবিসমূহ" />
      <ul class="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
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
