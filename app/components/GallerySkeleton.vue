<script setup lang="ts">
// গ্যালারির ছবি API থেকে আসার আগে masonry-আকারের ঝিলিক (বিভিন্ন উচ্চতা, যাতে আসল গ্রিডের মতো লাগে)
withDefaults(defineProps<{ count?: number }>(), { count: 9 })
const ratios = ['3 / 2', '4 / 5', '1 / 1', '3 / 4', '4 / 3', '5 / 4']
</script>

<template>
  <ul class="columns-1 gap-4 sm:columns-2 lg:columns-3" aria-busy="true" aria-label="ছবি লোড হচ্ছে">
    <li v-for="n in count" :key="n" class="mb-4 break-inside-avoid" aria-hidden="true">
      <div class="skeleton w-full rounded-2xl" :style="{ aspectRatio: ratios[(n - 1) % ratios.length] }" />
    </li>
  </ul>
</template>
