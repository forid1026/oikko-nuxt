<script setup lang="ts">
usePageSeo({
  title: 'যুক্ত হোন',
  description: 'নিয়মিত দাতা, দাতা সদস্য, স্বেচ্ছাসেবী বা প্রচার সহযোগী হিসেবে ঐক্যের সাথে যুক্ত হোন।',
})
</script>

<template>
  <div>
    <PageHero title="আমাদের সাথে যুক্ত হোন" subtitle="আপনার জন্য উপযুক্ত ধরনটি বেছে নিয়ে তথ্য পাঠান।" :crumbs="[{ label: 'হোম', to: '/' }, { label: 'যুক্ত হোন' }]" />
    <section class="section">
      <div class="container-page"><JoinForm /></div>
    </section>
  </div>
</template>
