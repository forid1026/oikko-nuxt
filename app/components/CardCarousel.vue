<script setup lang="ts" generic="T">
// কার্ড carousel: ডেস্কটপে ৩টি, ট্যাবলেটে ২টি, মোবাইলে ১.২টি। scroll-snap (টাচে swipe), পাশে তীর বাটন।
const props = defineProps<{ items: T[]; label: string; itemKey: (item: T) => string }>()

const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function update() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4
}
function scrollByCard(dir: 1 | -1) {
  const el = track.value
  const card = el?.firstElementChild as HTMLElement | undefined
  if (!el || !card) return
  el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' })
}

onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => window.removeEventListener('resize', update))
watch(() => props.items.length, () => nextTick(update))

const arrow =
  'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-blue/20 bg-white text-blue shadow-card hover:bg-blue hover:text-white disabled:pointer-events-none disabled:opacity-0'
</script>

<template>
  <div class="relative" role="region" aria-roledescription="carousel" :aria-label="label">
    <div ref="track" class="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 py-4 sm:scroll-px-6 sm:px-6" tabindex="0" @scroll.passive="update">
      <div
        v-for="(item, i) in items"
        :key="itemKey(item)"
        class="w-[83%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)]"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${toBn(i + 1)} / ${toBn(items.length)}`"
      >
        <slot :item="item" />
      </div>
    </div>
    <button type="button" :class="[arrow, 'left-0']" :disabled="atStart" aria-label="আগেরটি দেখুন" @click="scrollByCard(-1)">
      <AppIcon name="chevron-left" />
    </button>
    <button type="button" :class="[arrow, 'right-0']" :disabled="atEnd" aria-label="পরেরটি দেখুন" @click="scrollByCard(1)">
      <AppIcon name="chevron-right" />
    </button>
  </div>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
