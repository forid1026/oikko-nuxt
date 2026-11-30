<script setup lang="ts">
import { categories } from '~/data/categories'
import type { Fund } from '~/data/funds'

const props = defineProps<{ fund: Fund }>()
const category = computed(() => (props.fund.category === 'general' ? 'selfreliance' : props.fund.category))
</script>

<template>
  <article class="card card-hover group flex h-full flex-col overflow-hidden text-center">
    <CoverImage v-if="fund.image || fund.category !== 'general'" :src="fund.image" :alt="`${fund.title}-এর ছবি`" :category="category" />
    <div v-else class="flex aspect-[16/10] items-center justify-center" :class="categories.selfreliance.surface" aria-hidden="true">
      <AppIcon name="heart" :size="56" class="text-white" />
    </div>
    <div class="flex flex-1 flex-col p-4">
      <h3>{{ fund.title }}</h3>
      <div class="flex-1"><p class="mt-1 line-clamp-3 text-navy/80">{{ fund.summary }}</p></div>
      <NuxtLink :to="{ path: '/donate', query: { fund: fund.slug } }" class="btn btn-primary mt-4 w-full" :aria-label="`${fund.title}-এ দান করুন`">
        দান করুন
      </NuxtLink>
    </div>
  </article>
</template>
