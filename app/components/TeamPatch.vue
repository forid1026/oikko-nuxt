<script setup lang="ts">
import { founder } from '~/data/founder'
import type { TeamMember } from '~/data/team'

// টিমের "কাঁথা"র এক টুকরো: পুরো টুকরোজুড়ে ছবি, নিচে রঙিন নাম-পট্টি।
// large = প্রতিষ্ঠাতার বড় টুকরো। ছবি না থাকলে রঙিন জমিনে নামের প্রথম অক্ষর।
const props = defineProps<{ member: TeamMember; tone: string; large?: boolean }>()
const initial = computed(() => Array.from(props.member.name.trim())[0] ?? '?')
// focus: ছবির কোন অংশ মাঝে থাকবে; zoom: দূর থেকে তোলা ছবি কাছে আনা
const photoStyle = computed(() => ({
  objectPosition: props.member.focus ?? '50% 20%',
  transformOrigin: props.member.focus ?? '50% 20%',
  transform: props.member.zoom ? `scale(${props.member.zoom})` : undefined,
}))
</script>

<template>
  <article class="tile h-full min-h-56 shadow-card">
    <NuxtImg
      v-if="member.photo"
      :src="member.photo"
      :alt="`${member.name}, ${member.role}`"
      :width="large ? 560 : 280"
      :height="large ? 700 : 350"
      :sizes="large ? 'sm:100vw md:560px' : 'sm:50vw md:280px'"
      loading="lazy"
      class="skeleton absolute inset-0 h-full w-full object-cover"
      :style="photoStyle"
    />
    <div v-else class="absolute inset-0 flex items-center justify-center pb-16 font-bold" :class="[tone, large ? 'text-9xl' : 'text-7xl']" aria-hidden="true">
      {{ initial }}
    </div>
    <span class="stitch-frame !inset-2" aria-hidden="true" />

    <a
      v-if="member.facebook"
      :href="member.facebook"
      target="_blank"
      rel="noopener noreferrer"
      class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue shadow-card hover:bg-blue hover:text-white"
      :aria-label="`${member.name}-এর ফেসবুক প্রোফাইল`"
    >
      <AppIcon name="facebook" :size="18" />
    </a>

    <div class="absolute inset-x-3 bottom-3 rounded-xl border border-white/40 text-center shadow-lg" :class="[tone, large ? 'px-5 py-4' : 'px-2 py-2']">
      <h3 class="leading-snug" :class="large ? '!text-2xl md:!text-3xl' : '!text-base md:!text-lg'" style="color: inherit">{{ member.name }}</h3>
      <p :class="large ? 'text-base' : 'text-sm'">{{ member.role }}</p>
      <template v-if="large">
        <blockquote v-if="member.quote" class="mt-2">“{{ member.quote }}”</blockquote>
        <NuxtLink v-if="isFilled(founder.pullQuote)" to="/about#founder" class="mt-2 inline-block font-semibold underline decoration-dashed underline-offset-4">প্রতিষ্ঠাতার কথা পড়ুন</NuxtLink>
      </template>
    </div>
  </article>
</template>
