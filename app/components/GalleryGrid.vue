<script setup lang="ts">
import { categories } from '~/data/categories'
import type { LightboxItem } from '~/types/project'

// Masonry (CSS columns) ছবির গ্রিড; ক্লিক করলে Lightbox খোলে।
// অনেক ছবি থাকলে ধাপে ধাপে দেখায়, দুইভাবে:
// - total না দিলে: সব ছবি হাতে আছে, প্রথমে pageSize-টি দেখায়, "আরও ছবি" চাপলে আরও।
// - total দিলে: API থেকে পাতা ধরে আসে; "আরও ছবি" চাপলে `more` পাঠায়, পেজ পরের পাতা আনে।
const props = withDefaults(defineProps<{ items: LightboxItem[]; pageSize?: number; total?: number; loadingMore?: boolean }>(), {
  pageSize: 12,
  total: undefined,
  loadingMore: false,
})
const emit = defineEmits<{ more: [] }>()
const server = computed(() => props.total !== undefined)
const count = computed(() => props.items.length)
const shown = ref(props.pageSize)
const visible = computed(() => (server.value ? props.items : props.items.slice(0, shown.value)))
const remaining = computed(() => (server.value ? props.total! : props.items.length) - visible.value.length)
const more = () => (server.value ? emit('more') : (shown.value += props.pageSize))
const { index, open, close, next, prev } = useLightbox(count)
</script>

<template>
  <div>
    <ul class="columns-1 gap-4 sm:columns-2 lg:columns-3">
      <li v-for="(item, i) in visible" :key="item.src ?? i" class="mb-4 break-inside-avoid">
        <button
          type="button"
          class="group relative block w-full overflow-hidden rounded-2xl shadow-card transition-transform duration-200 hover:-translate-y-1"
          :aria-label="`ছবিটি বড় করে দেখুন: ${item.alt}`"
          @click="open(i)"
        >
          <NuxtImg
            v-if="item.src"
            :src="item.src"
            :alt="item.alt"
            :width="item.width"
            :height="item.height"
            sizes="sm:100vw md:50vw lg:380px"
            loading="lazy"
            class="skeleton h-auto w-full"
          />
          <div
            v-else
            class="relative flex w-full items-center justify-center"
            :class="categories[item.category ?? 'education'].badge"
            :style="{ aspectRatio: `${item.width ?? 3} / ${item.height ?? 2}` }"
            role="img"
            :aria-label="item.alt"
          >
            <div class="absolute inset-0 bg-linear-to-br from-white/30 to-transparent" aria-hidden="true" />
            <AppIcon :name="categories[item.category ?? 'education'].icon" :size="44" class="relative opacity-80" />
          </div>
        </button>
      </li>
    </ul>
    <div v-if="remaining > 0" class="mt-6 text-center">
      <button type="button" class="btn btn-outline" :disabled="loadingMore" @click="more">
        {{ loadingMore ? 'লোড হচ্ছে…' : `আরও ছবি দেখুন (${toBn(remaining)}টি বাকি)` }}
      </button>
    </div>
    <Lightbox :items="items" :index="index" @close="close" @next="next" @prev="prev" />
  </div>
</template>
