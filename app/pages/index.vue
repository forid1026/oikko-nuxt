<script setup lang="ts">
import { funds, type Fund } from '~/data/funds'
import { site } from '~/data/site'
import type { PostItem } from '~/types/post'
import type { ProjectItem } from '~/types/project'

usePageSeo({
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  noSuffix: true,
})

// lazy: পেজ বদলের সময় আগে পেজ খুলে skeleton দেখায় (prerender-এ ডাটা আগেই থাকে)
const { data, status } = await useLazyAsyncData('home-projects', () => apiGet<ProjectItem[]>('/projects', { status: 'ongoing' }))
const loading = computed(() => status.value === 'pending' && !data.value)
const all = computed(() => (data.value ?? []) as ProjectItem[])
// চলমান কার্যক্রমের মধ্যে featured: true চিহ্নিতগুলো; একটিও না থাকলে সব চলমান
const ongoing = computed(() => {
  const running = all.value.filter((p) => p.status === 'ongoing')
  const featured = running.filter((p) => p.featured)
  return featured.length ? featured : running
})

const { data: postData, status: postStatus } = await useLazyAsyncData('home-posts', () => apiGet<PostItem[]>('/blogs', { per_page: 3 }))
const posts = computed(() => (postData.value ?? []) as PostItem[])
const postsLoading = computed(() => postStatus.value === 'pending' && !postData.value)

const projectKey = (p: ProjectItem) => p.path
const fundKey = (f: Fund) => f.slug
</script>

<template>
  <div>
    <HeroSlider />
    <JourneyPath />

    <!-- সংখ্যা -->
    <section class="bg-blue-900 py-10 text-white" aria-label="সংখ্যায় ঐক্য">
      <div class="container-page grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        <StatCounter dark :value="site.stats.people" suffix="+" label="মানুষকে সাহায্য" />
        <StatCounter dark :value="site.stats.members" suffix="+" label="সক্রিয় স্বেচ্ছাসেবী" />
        <StatCounter dark :value="site.foundedYear" plain label="সাল থেকে যাত্রা" />
        <StatCounter dark text="সারা দেশে" label="আমাদের কাজের পরিধি" />
      </div>
    </section>

    <!-- চলমান কার্যক্রম -->
    <section class="section" aria-labelledby="work-title">
      <div class="container-page">
        <SectionHeading id="work-title" title="চলমান কার্যক্রমসমূহ" />
        <div class="mt-6">
          <div v-if="loading" class="grid gap-5 py-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="কার্যক্রম লোড হচ্ছে">
            <ProjectCardSkeleton v-for="n in 3" :key="n" />
          </div>
          <CardCarousel v-else v-slot="{ item }" :items="ongoing" :item-key="projectKey" label="চলমান কার্যক্রম" class="-mx-4 sm:-mx-6">
            <ProjectCard :project="item" />
          </CardCarousel>
        </div>
        <div class="mt-6 text-center">
          <NuxtLink to="/projects" class="btn btn-primary">সব কার্যক্রম দেখুন <AppIcon name="arrow-right" :size="18" /></NuxtLink>
        </div>
      </div>
    </section>

    <!-- তহবিল -->
    <section class="section bg-kantha" aria-labelledby="funds-title">
      <div class="container-page">
        <SectionHeading id="funds-title" title="অনুদান তহবিলসমূহ" subtitle="যে কাজে পাশে থাকতে চান, সেই তহবিল বেছে নিন।" />
        <CardCarousel v-slot="{ item }" :items="funds" :item-key="fundKey" label="অনুদান তহবিল" class="-mx-4 mt-6 sm:-mx-6">
          <FundCard :fund="item" />
        </CardCarousel>
        <div class="mt-6 text-center">
          <NuxtLink to="/funds" class="btn btn-primary">সব তহবিল দেখুন <AppIcon name="arrow-right" :size="18" /></NuxtLink>
        </div>
      </div>
    </section>

    <JoinTiles />
    <!-- প্রতিষ্ঠাতার বার্তা: data/founder.ts-এ লেখা বসালে দেখায় -->
    <FounderBand />
    <PhotoGrid />

    <!-- ব্লগ -->
    <section v-if="postsLoading || posts.length" class="section bg-kantha" aria-labelledby="blog-title">
      <div class="container-page">
        <SectionHeading id="blog-title" title="ব্লগ" />
        <div v-if="postsLoading" class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="লেখা লোড হচ্ছে">
          <PostCardSkeleton v-for="n in 3" :key="n" />
        </div>
        <div v-else class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <PostCard v-for="p in posts" :key="p.path" :post="p" />
        </div>
        <div class="mt-8 text-center">
          <NuxtLink to="/blog" class="btn btn-primary">সব লেখা পড়ুন <AppIcon name="arrow-right" :size="18" /></NuxtLink>
        </div>
      </div>
    </section>

    <PartnerStrip />
  </div>
</template>
