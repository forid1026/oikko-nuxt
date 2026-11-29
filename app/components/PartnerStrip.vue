<script setup lang="ts">
import { partners } from '~/data/partners'
</script>

<template>
  <section v-if="partners.length" class="section" aria-labelledby="partners-title">
    <div class="container-page">
      <SectionHeading id="partners-title" title="আমাদের উদ্যোগ ও সহযোগী" />
      <ul class="mt-8 flex flex-wrap items-center justify-center gap-10">
        <li v-for="p in partners" :key="p.name">
          <component :is="p.url ? 'a' : 'span'" :href="p.url" :target="p.url ? '_blank' : undefined" rel="noopener noreferrer">
            <img :src="p.logo" :alt="p.name" loading="lazy" class="h-14 w-auto" />
          </component>
        </li>
      </ul>
    </div>
  </section>
</template>
