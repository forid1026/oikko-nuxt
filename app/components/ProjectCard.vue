<script setup lang="ts">
import { categories } from '~/data/categories'
import type { ProjectItem } from '~/types/project'

const props = defineProps<{ project: ProjectItem }>()
const meta = computed(() => categories[props.project.category])
</script>

<template>
  <article class="card card-hover group flex h-full flex-col overflow-hidden">
    <CoverImage :src="project.cover" :alt="`${project.title} কার্যক্রমের ছবি`" :category="project.category" />
    <div class="flex flex-1 flex-col p-4">
      <p class="flex items-center gap-2 text-sm font-semibold text-navy/75">
        <span class="h-2.5 w-2.5 rounded-full" :class="meta.surface" aria-hidden="true" />
        {{ project.categoryLabel }}, {{ project.statusLabel }}
      </p>
      <h3 class="mt-1">{{ project.title }}</h3>
      <p class="mt-1 line-clamp-2 flex-1 pb-[0.2em] text-navy/80">{{ project.summary }}</p>
      <p v-if="isFilled(project.beneficiaries)" class="mt-2 flex items-center gap-2 text-sm font-medium text-navy/80">
        <AppIcon name="users" :size="16" /> উপকারভোগী: {{ project.beneficiaries }}
      </p>
      <NuxtLink :to="project.path" class="btn mt-4 w-full border border-blue/30 bg-surface text-blue hover:bg-blue hover:text-white" :aria-label="`${project.title}: বিস্তারিত দেখুন`">
        বিস্তারিত দেখুন
      </NuxtLink>
    </div>
  </article>
</template>
