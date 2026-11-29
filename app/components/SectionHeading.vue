<script setup lang="ts">
const props = withDefaults(
  defineProps<{ title: string; subtitle?: string; align?: 'left' | 'center'; as?: 'h1' | 'h2' }>(),
  { align: 'center', as: 'h2' },
)
</script>

<template>
  <div :class="props.align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <component :is="props.as" class="balance">{{ title }}</component>
    <span class="stitch mt-3 w-20" :class="props.align === 'center' ? 'mx-auto' : ''" aria-hidden="true" />
    <p v-if="subtitle" class="mt-3 text-navy/80">{{ subtitle }}</p>
  </div>
</template>
