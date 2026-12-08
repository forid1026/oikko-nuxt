<script setup lang="ts">
// কার্যক্রম বা ব্লগের লেখা API থেকে আসার আগে: বড় ছবি, শিরোনাম ও অনুচ্ছেদের আকারে ঝিলিক
withDefaults(defineProps<{ hero?: boolean }>(), { hero: true })
</script>

<template>
  <div aria-busy="true" aria-label="লোড হচ্ছে">
    <div v-if="hero" class="skeleton min-h-[22rem] w-full md:min-h-[26rem]" aria-hidden="true" />
    <div class="container-page py-10" aria-hidden="true">
      <div class="mx-auto max-w-3xl space-y-4">
        <div class="skeleton h-4 w-40 rounded-lg" />
        <div class="skeleton h-10 w-4/5 rounded-xl" />
        <div class="skeleton h-5 w-1/3 rounded-lg" />
        <div v-for="n in 3" :key="n" class="space-y-3 pt-4">
          <div class="skeleton h-4 w-full rounded-lg" />
          <div class="skeleton h-4 w-full rounded-lg" />
          <div class="skeleton h-4 w-11/12 rounded-lg" />
          <div class="skeleton h-4 w-2/3 rounded-lg" />
        </div>
      </div>
    </div>
  </div>
</template>
