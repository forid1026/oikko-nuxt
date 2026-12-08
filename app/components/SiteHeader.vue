<script setup lang="ts">
import { navItems, site } from '~/data/site'

// ভাসমান header: গোল কোণের সাদা পাত, hero-র ছবির উপর বসে থাকে।
// বড় পর্দায় সব লিংক এক সারিতে; ছোট পর্দায় header-এর ঠিক নিচে মেনু নামে।
const route = useRoute()
const header = ref<HTMLElement | null>(null)
const toggleBtn = ref<HTMLButtonElement | null>(null)
const open = ref(false)
const scrolled = ref(false)

/** বর্তমান পেজ active: হোম শুধু "/" -এ, বাকিগুলো উপ-পাথেও (যেমন /projects/slug) */
function isActive(to: string) {
  return to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`)
}

const closeMenu = () => (open.value = false)
const onScroll = () => (scrolled.value = window.scrollY > 8)
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    closeMenu()
    toggleBtn.value?.focus()
  }
}
// মেনুর বাইরে ক্লিক করলে বন্ধ
function onPointerDown(e: PointerEvent) {
  if (open.value && !header.value?.contains(e.target as Node)) closeMenu()
}
// পর্দা বড় হলে (সারির মেনু চলে এলে) নামানো মেনু বন্ধ
function onResize() {
  if (window.innerWidth >= 1024) closeMenu()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onPointerDown)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onPointerDown)
})
watch(() => route.fullPath, closeMenu)
</script>

<template>
  <header ref="header" class="pointer-events-none sticky top-0 z-50 h-(--header-h) pt-2 md:pt-3">
    <div class="container-page relative">
      <div
        class="pointer-events-auto flex h-16 items-center justify-between gap-2 rounded-2xl border border-blue/10 px-3 backdrop-blur-md transition-[background-color,box-shadow] duration-200 md:h-[4.5rem] md:px-4"
        :class="scrolled || open ? 'bg-white/95 shadow-card-hover' : 'bg-white/90 shadow-card'"
      >
        <NuxtLink to="/" class="flex shrink-0 items-center" aria-label="ঐক্য, হোম পেজ">
          <img :src="site.logo" alt="ঐক্য সংগঠনের লোগো" width="1178" height="1275" class="h-13 w-auto md:h-15" />
        </NuxtLink>

        <nav class="hidden items-center gap-1 lg:flex" aria-label="প্রধান মেনু">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="whitespace-nowrap rounded-lg px-2 py-2 text-[0.9375rem] font-medium transition-colors duration-200 xl:px-3 xl:text-base"
            :class="isActive(item.to) ? 'bg-surface text-blue' : 'text-navy hover:bg-surface hover:text-blue'"
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="flex shrink-0 items-center gap-2">
          <NuxtLink to="/donate" class="btn btn-donate whitespace-nowrap !px-3 !py-2 xl:!px-4"><AppIcon name="heart" :size="18" /> দান করুন</NuxtLink>
          <button
            ref="toggleBtn"
            type="button"
            class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-blue hover:bg-surface lg:hidden"
            :aria-expanded="open"
            aria-controls="mobile-menu"
            :aria-label="open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'"
            @click="open = !open"
          >
            <AppIcon :name="open ? 'close' : 'menu'" :size="26" />
          </button>
        </div>
      </div>

      <!-- ছোট পর্দার মেনু: header-এর নিচে, একই প্রস্থে -->
      <nav
        v-show="open"
        id="mobile-menu"
        class="pointer-events-auto absolute inset-x-4 top-full mt-2 max-h-[calc(100dvh-var(--header-h)-1rem)] overflow-y-auto rounded-2xl border border-blue/10 bg-white p-2 shadow-card-hover sm:inset-x-6 lg:hidden"
        aria-label="মোবাইল মেনু"
      >
        <ul>
          <li v-for="item in navItems" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="block rounded-lg px-3 py-2.5 text-lg font-medium"
              :class="isActive(item.to) ? 'bg-surface text-blue' : 'text-navy hover:bg-surface'"
              :aria-current="isActive(item.to) ? 'page' : undefined"
              @click="closeMenu"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
