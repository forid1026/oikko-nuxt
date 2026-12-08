<script setup lang="ts">
// টিমের তালিকা API থেকে আসার আগে: আসল "কাঁথা"র মতো গ্রিড (প্রথম টুকরো প্রতিষ্ঠাতার, বড়)
withDefaults(defineProps<{ count?: number }>(), { count: 8 })
</script>

<template>
  <ul class="grid grid-cols-2 gap-3 rounded-[2rem] bg-white p-3 shadow-card-hover lg:grid-cols-4" aria-busy="true" aria-label="টিম লোড হচ্ছে">
    <li class="col-span-2 aspect-[4/5] lg:row-span-2 lg:aspect-auto" aria-hidden="true">
      <div class="skeleton h-full w-full rounded-[22px]" />
    </li>
    <li v-for="n in count - 1" :key="n" class="aspect-[4/5]" aria-hidden="true">
      <div class="skeleton h-full w-full rounded-[22px]" />
    </li>
  </ul>
</template>
