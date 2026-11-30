<script setup lang="ts">
import type { IconName } from './AppIcon.vue'

// তিনটি স্তম্ভ: ডেস্কটপে পাশাপাশি, মাঝে সেলাই-দাগ। লেখা মিশন ও কাজের তালিকা থেকে; কোনো সংখ্যা বানানো হয়নি।
const pillars: { title: string; text: string; icon: IconName; color: string }[] = [
  { title: 'শিক্ষা', icon: 'book', color: 'text-blue', text: 'বৃত্তি ও শিক্ষাসামগ্রী দিয়ে চেষ্টা করি, যেন অভাবে কোনো শিক্ষার্থীর পড়া থেমে না যায়।' },
  { title: 'সেবা', icon: 'heart', color: 'text-pink', text: 'ঈদে খাবার, শীতে গরম কাপড় আর দুর্যোগে জরুরি সামগ্রী নিয়ে অসহায় পরিবারের পাশে থাকি।' },
  { title: 'স্বাবলম্বন', icon: 'leaf', color: 'text-green-700', text: 'সাহায্যের পর নিজের পায়ে দাঁড়ানো, যেন কারও কাছে আর হাত পাততে না হয়।' },
]
</script>

<template>
  <section class="section" aria-labelledby="pillars-title">
    <div class="container-page">
      <SectionHeading id="pillars-title" title="মানবতার পাশে, স্বাবলম্বনের পথে" />
      <ul class="mt-8 grid divide-y-2 divide-dashed divide-blue/20 md:grid-cols-3 md:divide-x-2 md:divide-y-0">
        <li v-for="p in pillars" :key="p.title" class="flex flex-col items-center px-6 py-6 text-center md:py-2">
          <AppIcon :name="p.icon" :size="48" :class="p.color" />
          <h3 class="mt-3 !text-2xl">{{ p.title }}</h3>
          <p class="mt-2 max-w-xs text-navy/80">{{ p.text }}</p>
        </li>
      </ul>
      <div class="mt-8 text-center">
        <NuxtLink to="/about" class="btn btn-primary">আরও জানুন <AppIcon name="arrow-right" :size="18" /></NuxtLink>
      </div>
    </div>
  </section>
</template>
