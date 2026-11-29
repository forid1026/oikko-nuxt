<script setup lang="ts">
import { categories } from '~/data/categories'
import { slides } from '~/data/slides'

// নিজের হালকা slider (কোনো নতুন dependency নেই): cross-fade ও Ken Burns scroll-snap লাইব্রেরির চেয়ে এভাবে সরল ও স্থিতিশীল।
// autoplay-এর সময় চলে CSS progress bar-এর animation দিয়ে (animationend হলে পরের স্লাইড), তাই pause করলে bar ও সময় একসাথে থামে।
const AUTOPLAY_MS = 6000
const count = slides.length

const current = ref(0)
const previous = ref<number | null>(null) // fade-out চলার সময় Ken Burns ধরে রাখতে
const userPlaying = ref(true)
const hovered = ref(false)
const focused = ref(false)
const tabHidden = ref(false)
const reduced = ref(false)

const running = computed(() => userPlaying.value && !hovered.value && !focused.value && !tabHidden.value && !reduced.value)

function go(i: number) {
  const target = (i + count) % count
  if (target === current.value) return
  previous.value = current.value
  current.value = target
}
const next = () => go(current.value + 1)
const prev = () => go(current.value - 1)
const onBarEnd = () => {
  if (!reduced.value) next()
}

// ---- swipe / drag ----
let startX = 0
let startY = 0
let tracking = false
function onPointerDown(e: PointerEvent) {
  if ((e.target as HTMLElement).closest('a,button')) return
  tracking = true
  startX = e.clientX
  startY = e.clientY
}
function onPointerUp(e: PointerEvent) {
  if (!tracking) return
  tracking = false
  const dx = e.clientX - startX
  const dy = e.clientY - startY
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') next()
  else if (e.key === 'ArrowLeft') prev()
}
function onFocusOut(e: FocusEvent) {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) focused.value = false
}

const onVisibility = () => (tabHidden.value = document.hidden)
onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.addEventListener('visibilitychange', onVisibility)
})
onBeforeUnmount(() => document.removeEventListener('visibilitychange', onVisibility))
</script>

<template>
  <section
    class="group relative isolate -mt-(--header-h) h-[42rem] touch-pan-y select-none overflow-hidden bg-blue-900 text-white md:h-[40rem] lg:h-[44rem]"
    role="region"
    aria-roledescription="carousel"
    aria-label="ঐক্যের কাজের স্লাইড"
    @pointerenter="hovered = true"
    @pointerleave="hovered = false"
    @focusin="focused = true"
    @focusout="onFocusOut"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
    @keydown="onKeydown"
  >
    <h1 class="sr-only">ঐক্য, ২০১৫ থেকে মানবতার পাশে</h1>

    <div aria-atomic="false" :aria-live="running ? 'off' : 'polite'" class="absolute inset-0">
      <div
        v-for="(s, i) in slides"
        :key="s.id"
        class="slide absolute inset-0 transition-opacity duration-1000"
        :class="i === current ? 'slide-active z-10 opacity-100' : 'z-0 opacity-0'"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${toBn(i + 1)} / ${toBn(count)}`"
        :aria-hidden="i !== current"
        :inert="i !== current"
      >
        <!-- ছবি; না থাকলে ক্যাটাগরির আভা ও কাঁথার ফোঁড় -->
        <div class="absolute inset-0" :class="!reduced && (i === current || i === previous) ? 'kenburns' : ''">
          <NuxtImg
            v-if="s.image"
            :src="s.image"
            :alt="s.imageAlt"
            sizes="sm:100vw"
            :loading="i === 0 ? 'eager' : 'lazy'"
            :fetchpriority="i === 0 ? 'high' : 'auto'"
            class="skeleton h-full w-full object-cover"
          />
          <div v-else class="relative h-full w-full bg-blue" aria-hidden="true">
            <div class="absolute -right-24 top-10 h-[34rem] w-[34rem] rounded-full opacity-55 blur-3xl" :class="categories[s.category].surface" />
            <div class="absolute right-[6%] top-[22%] hidden rotate-6 grid-cols-2 gap-4 lg:grid">
              <span class="flex h-36 w-36 items-center justify-center rounded-3xl border-2 border-dashed border-white/50" :class="categories[s.category].surface">
                <AppIcon :name="categories[s.category].icon" :size="72" class="text-white" />
              </span>
              <span class="mt-10 h-36 w-36 rounded-3xl border-2 border-dashed border-white/50 bg-orange" />
              <span class="-mt-10 h-36 w-36 rounded-3xl border-2 border-dashed border-white/50 bg-green" />
              <span class="h-36 w-36 rounded-3xl border-2 border-dashed border-white/50 bg-pink" />
            </div>
          </div>
        </div>
        <!-- লেখা পড়ার জন্য --blue-900 থেকে স্বচ্ছ overlay (সাদা লেখা, WCAG AA) -->
        <div class="absolute inset-0 bg-linear-to-r from-blue-900/95 via-blue-900/75 to-blue-900/20" />

        <div class="container-page relative flex h-full flex-col justify-center pb-28 pt-(--header-h)">
          <div class="max-w-xl">
            <h2 class="step balance !text-white" style="--i: 0; font-size: clamp(2.1rem, 5vw, 3.5rem); line-height: 1.3">{{ s.title }}</h2>
            <p class="step mt-3 text-lg text-white/95" style="--i: 1">{{ s.text }}</p>
            <div class="step mt-6 flex flex-wrap gap-3" style="--i: 2">
              <NuxtLink :to="s.href" class="btn btn-donate">{{ s.cta ?? 'আরও জানুন' }}</NuxtLink>
              <NuxtLink to="/projects" class="btn border-2 border-white/60 text-white hover:bg-white hover:text-blue">কার্যক্রমসমূহ</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- নিচে: স্লাইড বেছে নেওয়া ও pause/play (দ্রুত দান কার্ডের ঠিক উপরে) -->
    <div class="absolute inset-x-0 bottom-20 z-20 md:bottom-24">
      <div class="container-page flex items-center gap-3">
        <div class="flex w-48 gap-2 sm:w-72">
          <button
            v-for="(s, i) in slides"
            :key="s.id"
            type="button"
            class="group/bar flex h-8 flex-1 cursor-pointer items-center"
            :aria-label="`${toBn(i + 1)} নম্বর স্লাইডে যান`"
            :aria-current="i === current ? 'true' : undefined"
            @click="go(i)"
          >
            <span class="relative block h-1 w-full overflow-hidden rounded-full bg-white/35 group-hover/bar:h-1.5">
              <span v-if="i < current || (i === current && reduced)" class="absolute inset-0 bg-white" />
              <span
                v-else-if="i === current"
                :key="`fill-${current}`"
                class="bar-fill absolute inset-0 bg-white"
                :style="{ animationDuration: `${AUTOPLAY_MS}ms`, animationPlayState: running ? 'running' : 'paused' }"
                @animationend="onBarEnd"
              />
            </span>
          </button>
        </div>
        <button
          type="button"
          class="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/15 hover:bg-white/30"
          :aria-label="userPlaying ? 'অটোপ্লে থামান' : 'অটোপ্লে চালু করুন'"
          :disabled="reduced"
          @click="userPlaying = !userPlaying"
        >
          <svg v-if="userPlaying && !reduced" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
          <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kenburns {
  animation: kenburns 8s ease-out forwards;
}
@keyframes kenburns {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.08);
  }
}

/* লেখা ক্রমান্বয়ে উঠে আসে: badge → শিরোনাম → বর্ণনা → বাটন */
.step {
  opacity: 0;
  transform: translateY(18px);
}
.slide-active .step {
  animation: step-in 700ms cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
  animation-delay: calc(var(--i) * 140ms + 250ms);
}
@keyframes step-in {
  to {
    opacity: 1;
    transform: none;
  }
}

.bar-fill {
  transform-origin: left;
  animation: bar-fill linear forwards;
}
@keyframes bar-fill {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .kenburns {
    animation: none;
  }
  .step,
  .slide-active .step {
    opacity: 1;
    transform: none;
    animation: none;
  }
}
</style>
