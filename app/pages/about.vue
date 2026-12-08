<script setup lang="ts">
import { milestones } from '~/data/milestones'
import { site } from '~/data/site'
import type { ProjectItem } from '~/types/project'

usePageSeo({
  title: 'আমাদের সম্পর্কে',
  description: `ঐক্যের গল্প, মিশন ও মূল্যবোধ। ${toBn(site.foundedYear)} সাল থেকে আমরা সারা বাংলাদেশে মানুষের পাশে আছি।`,
})

const hasMilestones = milestones.some((m) => isFilled(m.year) && isFilled(m.title))

const { data } = await useLazyAsyncData('projects-all', () => apiGet<ProjectItem[]>('/projects'))
const projects = computed(() => (data.value ?? []) as ProjectItem[])

// TODO: ভিশনের বাক্যটি আমি মিশন থেকে সাজিয়েছি। আপনাদের নিজস্ব ভিশন থাকলে সেটি বসান।
const startStats = computed(() => [
  { label: 'যাত্রা শুরু', value: toBn(site.foundedYear), tone: 'bg-blue text-white' },
  { label: 'মানুষের পাশে', value: `${formatBn(site.stats.people)}+`, tone: 'bg-green-700 text-white' },
  { label: 'সক্রিয় সদস্য', value: `${toBn(site.stats.members)}+`, tone: 'bg-orange text-navy' },
])

const values = [
  { icon: 'heart' as const, title: 'মানবতা', text: 'প্রতিটি মানুষ সমান মর্যাদার যোগ্য, এই বিশ্বাস থেকেই আমাদের সব কাজ।', tone: 'bg-pink text-white', badge: 'bg-white text-pink' },
  { icon: 'check' as const, title: 'সততা ও স্বচ্ছতা', text: 'দাতার প্রতিটি টাকার হিসাব আমরা খোলামেলাভাবে জানাতে চাই।', tone: 'bg-blue text-white', badge: 'bg-white text-blue' },
  { icon: 'users' as const, title: 'সহযাত্রা', text: 'যাদের পাশে দাঁড়াই, তাঁরা আমাদের সহযাত্রী। আমরা করুণা নয়, সম্মান নিয়ে কাজ করি।', tone: 'bg-green-700 text-white', badge: 'bg-white text-green-700' },
  { icon: 'home' as const, title: 'স্বাবলম্বন', text: 'লক্ষ্য শুধু সাহায্য নয়, মানুষকে নিজের পায়ে দাঁড়াতে সহায়তা করা।', tone: 'bg-sky-700 text-white', badge: 'bg-white text-sky-700' },
]
</script>

<template>
  <div>
    <PageHero
      title="আমাদের সম্পর্কে"
      subtitle="ঐক্য একটি অলাভজনক স্বেচ্ছাসেবী সংগঠন। ২০১৫ থেকে আমরা মানুষের পাশে আছি।"
      :crumbs="[{ label: 'হোম', to: '/' }, { label: 'আমাদের সম্পর্কে' }]"
    />

    <section class="section">
      <div class="container-page grid items-stretch gap-10 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <SectionHeading title="যেভাবে শুরু" align="left" />
          <div class="mt-6 space-y-4 text-lg md:text-xl md:leading-[1.9]">
            <p>
              <span class="font-semibold text-blue">২০১৫ সালে</span> তেঁতুলিয়ার কয়েকজন তরুণের স্বেচ্ছাসেবী উদ্যোগ হিসেবে ঐক্যের যাত্রা শুরু।
              চারপাশের মানুষের কষ্ট দেখে মনে হয়েছিল, একা যা পারা যায় না, সবাই মিলে তা সম্ভব।
            </p>
            <p>
              ঈদের খাবার আর শীতের কম্বল থেকে শুরু করে শিক্ষা সহায়তা, দুর্যোগে পাশে দাঁড়ানো, চিকিৎসা, বৃক্ষরোপণ আর স্বাবলম্বী প্রকল্প,
              প্রয়োজন যেখানে, আমরা সেখানেই পৌঁছানোর চেষ্টা করি।
            </p>
          </div>
          <dl class="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
            <div v-for="s in startStats" :key="s.label" class="tile p-4 text-center shadow-card sm:p-5" :class="s.tone">
              <dt class="text-sm opacity-90 sm:text-base">{{ s.label }}</dt>
              <dd class="text-2xl font-bold sm:text-3xl">{{ s.value }}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal :delay="100" class="h-full">
          <div class="flex h-full flex-col gap-6">
            <div class="card flex flex-1 flex-col justify-center border-l-4 border-blue p-7">
              <h2 class="!text-2xl">আমাদের মিশন</h2>
              <p class="mt-3 text-lg">
                সমাজের সুবিধাবঞ্চিত মানুষ, বিশেষ করে অতি দরিদ্র, গৃহহীন ও এতিম শিশুদের মানসম্মত শিক্ষা, পুষ্টি ও আশ্রয়ের মাধ্যমে
                দেশের সম্পদে পরিণত করতে সহায়তা করা।
              </p>
            </div>
            <div class="card flex flex-1 flex-col justify-center border-l-4 border-green p-7">
              <h2 class="!text-2xl">আমাদের ভিশন</h2>
              <p class="mt-3 text-lg">এমন একটি সমাজ, যেখানে কাউকে আর কারও কাছে হাত পাততে হয় না, প্রতিটি মানুষ নিজের পায়ে দাঁড়াতে পারেন।</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <!-- প্রতিষ্ঠাতার কথা -->
    <div class="section-alt">
      <FounderSection />
    </div>

    <section class="section">
      <div class="container-page">
        <SectionHeading title="আমাদের মূল্যবোধ" />
        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal v-for="(v, i) in values" :key="v.title" :delay="i * 80">
            <div class="tile h-full p-7 shadow-card" :class="v.tone">
              <span class="stitch-frame" aria-hidden="true" />
              <span class="relative mb-4 flex h-12 w-12 items-center justify-center rounded-full" :class="v.badge"><AppIcon :name="v.icon" :size="24" /></span>
              <h3 class="relative" style="color: inherit">{{ v.title }}</h3>
              <p class="relative mt-2 opacity-95">{{ v.text }}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- যাত্রাপথ: মাইলফলক + বছর ধরে কাজ -->
    <section v-if="hasMilestones" class="section section-alt" aria-labelledby="milestone-title">
      <div class="container-page">
        <SectionHeading id="milestone-title" title="আমাদের মাইলফলক" />
      </div>
      <div class="container-page mt-10 px-0 sm:px-6"><MilestoneSlider /></div>
    </section>

    <YearlyWork :projects="projects" />

    <section class="section section-alt">
      <div class="container-page">
        <Reveal>
          <div class="card mx-auto max-w-3xl p-8 text-center md:p-10">
            <span class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue text-white"><AppIcon name="info" :size="24" /></span>
            <h2 class="!text-2xl">স্বচ্ছতা ও জবাবদিহিতা</h2>
            <p class="mt-3 text-lg text-navy/85">
              আপনার দান কোথায় কীভাবে ব্যবহার হলো, তা জানার অধিকার আপনার আছে। আমরা নিয়মিত কাজের খবর ও দানের হিসাব ফেসবুক পেজে জানাতে চাই।
            </p>
            <p v-if="site.registration" class="mt-4 font-semibold text-blue">{{ site.registration }}</p>
            <!-- TODO: হিসাব প্রকাশের আসল পদ্ধতি (মাসিক/বার্ষিক, কোথায়) ঠিক হলে এখানে লিখুন -->
            <a :href="site.facebookPage" target="_blank" rel="noopener noreferrer" class="btn btn-outline mt-6"><AppIcon name="facebook" :size="18" /> ফেসবুক পেজে দেখুন</a>
          </div>
        </Reveal>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
