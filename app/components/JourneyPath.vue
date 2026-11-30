<script setup lang="ts">
import type { IconName } from './AppIcon.vue'

// "পথ": সেবা থেকে শিক্ষা, শিক্ষা থেকে স্বাবলম্বন। একটি সেলাই-রেখা ধাপে ধাপে উপরে ওঠে,
// শেষে লোগোর সূর্য। ক্রমটাই বক্তব্য, তাই সমান তিনটি কার্ড নয়। মোবাইলে রেখাটি খাড়া।
interface Stop {
  title: string
  moment: string
  text: string
  icon: IconName
  to: string
  link: string
  /** স্টেশনের গোল */
  dot: string
  /** ডেস্কটপে কতটা নিচ থেকে শুরু (রেখার সাথে মেলানো: পথের বিন্দু বদলালে এটিও বদলান) */
  rise: string
}

const stops: Stop[] = [
  { title: 'সেবা', moment: 'আজকের কষ্টে', icon: 'heart', to: '/projects?category=food', link: 'খাদ্যের কাজ', dot: 'bg-pink text-white', rise: 'md:pt-32', text: 'ঈদে খাবার, শীতে গরম কাপড় আর দুর্যোগে জরুরি সামগ্রী নিয়ে অসহায় পরিবারের পাশে থাকি।' },
  { title: 'শিক্ষা', moment: 'আগামীর জন্য', icon: 'book', to: '/projects?category=education', link: 'শিক্ষার কাজ', dot: 'bg-blue text-white', rise: 'md:pt-16', text: 'বৃত্তি ও শিক্ষাসামগ্রী দিয়ে চেষ্টা করি, যেন অভাবে কোনো শিক্ষার্থীর পড়া থেমে না যায়।' },
  { title: 'স্বাবলম্বন', moment: 'নিজের পায়ে', icon: 'leaf', to: '/projects?category=selfreliance', link: 'স্বাবলম্বী প্রকল্প', dot: 'bg-green-700 text-white', rise: 'md:pt-0', text: 'সাহায্যের পর নিজের আয়ের পথ, যেন কারও কাছে আর হাত পাততে না হয়।' },
]
</script>

<template>
  <section class="section overflow-hidden" aria-labelledby="path-title">
    <div class="container-page">
      <div class="max-w-xl">
        <h2 id="path-title" class="balance">মানবতার পাশে, স্বাবলম্বনের পথে</h2>
        <p class="mt-3 text-lg text-navy/80">আমাদের চাওয়া, আজকের সহায়তা থেকে একদিন প্রত্যেকে নিজের পায়ে দাঁড়ান।</p>
      </div>

      <div class="relative mt-10 md:mt-6">
        <!-- ডেস্কটপের সেলাই-পথ -->
        <svg class="pointer-events-none absolute inset-x-0 top-0 hidden h-52 w-full md:block" viewBox="0 0 600 208" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="path-colors" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0.15" stop-color="var(--color-pink)" />
              <stop offset="0.5" stop-color="var(--color-blue)" />
              <stop offset="0.85" stop-color="var(--color-green)" />
            </linearGradient>
          </defs>
          <path d="M0 196 C45 196 55 168 100 168 C190 168 210 104 300 104 C390 104 410 40 500 40 C545 40 560 22 600 12" stroke="url(#path-colors)" stroke-width="3" stroke-dasharray="11 9" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        </svg>
        <!-- মোবাইলের খাড়া পথ -->
        <span class="absolute bottom-10 left-8 top-10 border-l-[3px] border-dashed border-blue/30 md:hidden" aria-hidden="true" />

        <ol class="relative grid gap-9 md:grid-cols-3 md:gap-0">
          <li v-for="(s, i) in stops" :key="s.title" class="flex gap-5 md:flex-col md:items-center md:gap-0 md:px-5 md:text-center" :class="s.rise">
            <div class="relative h-16 w-16 shrink-0 md:h-20 md:w-20">
              <!-- শেষ ধাপে লোগোর সূর্য -->
              <svg v-if="i === stops.length - 1" class="absolute -inset-5 overflow-visible h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)]" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <path d="M31 17 A52 52 0 0 1 112 60" stroke="var(--color-green)" stroke-width="6" stroke-linecap="round" />
                <path d="M62 1v7M101 14l-5 6M119 49l-8 2" stroke="var(--color-yellow)" stroke-width="5" stroke-linecap="round" />
              </svg>
              <span class="relative flex h-full w-full items-center justify-center rounded-full shadow-card ring-8 ring-bg" :class="s.dot">
                <AppIcon :name="s.icon" :size="32" />
              </span>
            </div>
            <div class="md:mt-5">
              <p class="text-sm font-semibold text-navy/65">{{ s.moment }}</p>
              <h3 class="!text-2xl">{{ s.title }}</h3>
              <p class="mt-1 max-w-xs text-navy/80">{{ s.text }}</p>
              <NuxtLink :to="s.to" class="mt-2 inline-block font-semibold text-blue underline decoration-dashed decoration-2 underline-offset-4 hover:decoration-solid">{{ s.link }}</NuxtLink>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
