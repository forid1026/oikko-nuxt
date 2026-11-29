<script setup lang="ts">
import { video } from '~/data/videos'

// ক্লিক করার আগে শুধু ভিডিওর ছবি আসে; player লোড হয় ক্লিকের পরে (দ্রুত পেজ)।
const playing = ref(false)
const show = !!video.youtubeId || import.meta.dev
</script>

<template>
  <section v-if="show" class="section" aria-labelledby="video-title">
    <div class="container-page">
      <SectionHeading id="video-title" :title="video.title" />
      <div class="relative mx-auto mt-8 aspect-video max-w-5xl overflow-hidden rounded-2xl bg-blue-900 shadow-card">
        <iframe
          v-if="playing"
          :src="`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`"
          :title="video.title"
          class="h-full w-full border-0"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen
        />
        <button v-else-if="video.youtubeId" type="button" class="group absolute inset-0 cursor-pointer" aria-label="ভিডিও চালান" @click="playing = true">
          <img :src="`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`" alt="" loading="lazy" class="h-full w-full object-cover" />
          <span class="absolute left-1/2 top-1/2 flex h-18 w-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-orange text-navy shadow-lg group-hover:bg-yellow">
            <AppIcon name="play" :size="32" />
          </span>
        </button>
        <!-- শুধু ডেভেলপমেন্টে দেখায় -->
        <p v-else class="absolute inset-0 flex items-center justify-center p-6 text-center text-white">ভিডিও দেখাতে data/videos.ts-এ youtubeId বসান।</p>
      </div>
    </div>
  </section>
</template>
