<script setup lang="ts">
import { joinTypes } from '~/data/join'

// প্রথমটি পূর্ণ প্রস্থে বড় টাইল, বাকিগুলো এক সারিতে। প্রতিটি /join ফর্মে নিয়ে যায়।
</script>

<template>
  <section class="section" aria-labelledby="join-title">
    <div class="container-page">
      <SectionHeading id="join-title" title="আমাদের সাথে যুক্ত হোন" subtitle="যেভাবে পারেন, সেভাবেই পাশে থাকুন।" />
      <ul class="mt-8 grid gap-4 sm:grid-cols-2">
        <li v-for="(t, i) in joinTypes" :key="t.key" :class="i === 0 ? 'sm:col-span-2' : ''">
          <NuxtLink
            :to="{ path: '/join', query: { type: t.key } }"
            class="tile group flex h-full flex-col items-center justify-center gap-3 p-8 text-center shadow-card transition-shadow hover:shadow-card-hover"
            :class="[t.tone, i === 0 ? 'min-h-48' : 'min-h-40']"
          >
            <span class="stitch-frame !inset-2.5" :style="t.tone.includes('text-navy') ? 'border-color: rgba(11,42,64,.35)' : ''" aria-hidden="true" />
            <AppIcon :name="t.icon" :size="i === 0 ? 52 : 40" />
            <span class="text-2xl font-semibold">{{ t.title }}</span>
            <span v-if="i === 0" class="max-w-md">{{ t.text }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
