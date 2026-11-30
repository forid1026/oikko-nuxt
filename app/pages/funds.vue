<script setup lang="ts">
import { funds } from '~/data/funds'

usePageSeo({
  title: 'তহবিলসমূহ',
  description: 'ঐক্যের অনুদান তহবিল: শিক্ষা, খাদ্য, শীতবস্ত্র, দুর্যোগ সহায়তা, স্বাবলম্বী ও সাধারণ তহবিল।',
})
</script>

<template>
  <div>
    <PageHero title="অনুদান তহবিলসমূহ" subtitle="যে কাজে পাশে থাকতে চান, সেই তহবিল বেছে নিন।" :crumbs="[{ label: 'হোম', to: '/' }, { label: 'তহবিল' }]" />
    <section class="section">
      <ul class="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="f in funds" :key="f.slug"><FundCard :fund="f" /></li>
      </ul>
    </section>
    <NewsletterBand />
  </div>
</template>
