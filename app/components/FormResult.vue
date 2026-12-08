<script setup lang="ts">
import { site } from '~/data/site'
import type { SubmitStatus } from '~/composables/useFormSubmit'

// ফর্ম পাঠানোর ফল: পাঠানো হয়েছে / ইমেইল অ্যাপে Send চাপতে হবে / পাঠানো যায়নি।
defineProps<{ status: SubmitStatus; mailtoHref: string; messageText: string; errorText?: string }>()
defineEmits<{ reset: [] }>()
</script>

<template>
  <div class="card p-6 text-center" role="status">
    <template v-if="status === 'sent'">
      <span class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-700 text-white"><AppIcon name="check" :size="26" /></span>
      <h3>পাঠানো হয়েছে</h3>
      <p class="mt-1 text-navy/80">ধন্যবাদ। আমরা আপনার সাথে যোগাযোগ করব।</p>
    </template>
    <template v-else>
      <h3>{{ status === 'error' ? 'পাঠানো যায়নি' : 'ইমেইল অ্যাপে Send চাপুন' }}</h3>
      <p class="mt-1 text-navy/80">
        {{ status === 'error' ? 'নিচের বাটনে ইমেইল করুন, অথবা লেখাটি কপি করে পাঠান।' : `আপনার লেখা এখনো পাঠানো হয়নি। ইমেইল অ্যাপ না খুললে লেখাটি কপি করে ${site.email} ঠিকানায় পাঠান।` }}
      </p>
      <p v-if="status === 'error' && errorText" class="mt-2 font-semibold text-pink">{{ errorText }}</p>
      <pre class="mt-4 whitespace-pre-wrap break-words rounded-lg bg-surface p-4 text-left font-sans text-sm">{{ messageText }}</pre>
      <div class="mt-4 flex flex-wrap justify-center gap-3">
        <a :href="mailtoHref" class="btn btn-primary"><AppIcon name="mail" :size="18" /> ইমেইল খুলুন</a>
        <CopyButton :text="messageText" label="লেখা কপি করুন" />
      </div>
    </template>
    <button type="button" class="mt-4 cursor-pointer font-semibold text-blue underline underline-offset-4" @click="$emit('reset')">ফর্মে ফিরে যান</button>
  </div>
</template>
