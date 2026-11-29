<script setup lang="ts">
import { footerColumns, site } from '~/data/site'
</script>

<template>
  <footer class="bg-blue-900 text-white">
    <span class="stitch !h-1.5 !rounded-none" aria-hidden="true" />

    <div class="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
      <div class="col-span-2 md:col-span-3 lg:col-span-1">
        <!-- লোগোর রঙ গাঢ় নীল, তাই গাঢ় footer-এ সাদা জমিনে বসানো -->
        <NuxtLink to="/" class="inline-block rounded-xl bg-white p-2.5" aria-label="ঐক্য, হোম পেজ">
          <img :src="site.logo" alt="ঐক্য সংগঠনের লোগো" width="1178" height="1275" loading="lazy" class="h-20 w-auto" />
        </NuxtLink>
        <p class="mt-4 max-w-sm text-white/85">
          {{ site.tagline }}। শিক্ষা, পুষ্টি ও আশ্রয়ের মাধ্যমে মানুষকে নিজের পায়ে দাঁড়াতে সাহায্য করাই আমাদের কাজ।
        </p>
        <ul class="mt-4 space-y-2 text-sm text-white/85">
          <li class="flex gap-2"><AppIcon name="pin" :size="18" class="mt-0.5 shrink-0" /> <span>{{ site.address }}</span></li>
          <li class="flex gap-2"><AppIcon name="phone" :size="18" class="mt-0.5 shrink-0" /> <a :href="`tel:${site.phoneHref}`" class="hover:underline">{{ site.phoneDisplay }}</a></li>
          <li class="flex gap-2"><AppIcon name="mail" :size="18" class="mt-0.5 shrink-0" /> <a :href="`mailto:${site.email}`" class="[overflow-wrap:anywhere] hover:underline">{{ site.email }}</a></li>
        </ul>
        <div class="mt-4 flex gap-2">
          <a :href="site.facebookPage" target="_blank" rel="noopener noreferrer" class="flex h-10 w-10 items-center justify-center rounded-lg border border-white/35 hover:bg-white hover:text-blue-900" aria-label="ফেসবুক পেজ">
            <AppIcon name="facebook" />
          </a>
          <a :href="site.facebookGroup" target="_blank" rel="noopener noreferrer" class="flex h-10 w-10 items-center justify-center rounded-lg border border-white/35 hover:bg-white hover:text-blue-900" aria-label="ফেসবুক গ্রুপ">
            <AppIcon name="users" />
          </a>
        </div>
      </div>

      <nav v-for="col in footerColumns" :key="col.title" :aria-label="col.title">
        <h2 class="!text-lg !font-semibold !text-white">{{ col.title }}</h2>
        <ul class="mt-3 space-y-2">
          <li v-for="item in col.items" :key="item.to">
            <NuxtLink :to="item.to" class="text-white/85 underline-offset-4 hover:text-white hover:underline">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div class="border-t border-white/15">
      <p class="container-page py-4 text-center text-sm text-white/80">
        © ঐক্য (Oikko)। সর্বস্বত্ব সংরক্ষিত।<template v-if="site.registration"> {{ site.registration }}</template>
      </p>
    </div>
  </footer>
</template>
