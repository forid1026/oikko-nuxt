<script setup lang="ts">
import type { PostItem } from '~/types/post'

const route = useRoute()
const slug = String(route.params.slug)

const { data: post } = await useAsyncData(`post-${slug}`, () => queryCollection('posts').path(`/blog/${slug}`).first())
if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'লেখাটি পাওয়া যায়নি', fatal: true })
}

const { data: all } = await useAsyncData('posts-all', () => queryCollection('posts').order('publishedAt', 'DESC').all())
const others = computed(() => ((all.value ?? []) as PostItem[]).filter((p) => p.path !== post.value!.path).slice(0, 3))

usePageSeo({ title: post.value.title, description: post.value.summary, image: post.value.cover, path: post.value.path })
</script>

<template>
  <div v-if="post">
    <article class="container-page py-8">
      <div class="mx-auto max-w-3xl">
        <Breadcrumb :items="[{ label: 'হোম', to: '/' }, { label: 'ব্লগ', to: '/blog' }, { label: post.title }]" />
        <h1 class="balance mt-6 !text-3xl md:!text-4xl">{{ post.title }}</h1>
        <p class="mt-2 text-navy/70"><time :datetime="post.publishedAt">{{ bnDate(post.publishedAt) }}</time></p>
        <CoverImage v-if="post.cover" :src="post.cover" :alt="`${post.title} লেখার ছবি`" ratio="16 / 9" eager sizes="sm:100vw md:768px" class="mt-6 rounded-2xl" />
        <p class="mt-6 text-xl text-navy/90">{{ post.summary }}</p>
        <ContentRenderer :value="post" class="prose-oikko mt-6" />
        <div class="mt-10 border-t border-blue/10 pt-6">
          <p class="mb-3 font-semibold">শেয়ার করুন</p>
          <ShareButtons :title="post.title" :path="post.path" />
        </div>
      </div>
    </article>
    <section v-if="others.length" class="section section-alt">
      <div class="container-page">
        <SectionHeading title="আরও পড়ুন" />
        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <PostCard v-for="p in others" :key="p.path" :post="p" />
        </div>
      </div>
    </section>
  </div>
</template>
