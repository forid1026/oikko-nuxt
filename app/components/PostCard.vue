<script setup lang="ts">
import type { PostItem } from '~/types/post'

defineProps<{ post: PostItem }>()
</script>

<template>
  <NuxtLink :to="post.path" class="card card-hover group flex h-full flex-col overflow-hidden">
    <CoverImage v-if="post.cover" :src="post.cover" :alt="`${post.title} লেখার ছবি`" />
    <div v-else class="bg-kantha flex aspect-[16/9] items-center justify-center" aria-hidden="true">
      <span class="rounded-lg bg-blue px-4 py-1.5 font-semibold text-white">{{ post.topic }}</span>
    </div>
    <div class="flex flex-1 flex-col p-4">
      <h3 class="line-clamp-2 pb-[0.15em] group-hover:text-blue">{{ post.title }}</h3>
      <div class="flex-1"><p class="mt-1 line-clamp-3 text-navy/80">{{ post.summary }}</p></div>
      <p class="mt-3 text-sm text-navy/70"><time :datetime="post.publishedAt">{{ bnDate(post.publishedAt) }}</time></p>
    </div>
  </NuxtLink>
</template>
