import { applyBootstrap } from '~/data/apply'

// সাইট চালু হওয়ার সময় একবার /v1/bootstrap এনে app/data/*-এ বসায় (header, footer, slider, তহবিল, টিম, দানের তথ্য …)।
// server-এ আনা ডাটা payload-এ যায়, তাই browser আবার ডাকে না। API না পেলে ফাইলের মানই থাকে।
export default defineNuxtPlugin(async () => {
  const { data, error } = await useAsyncData('bootstrap', () => apiGet<Record<string, any>>('/bootstrap'))
  if (error.value) console.warn('[oikko] API থেকে ডাটা আনা যায়নি, ফাইলের মান দেখানো হচ্ছে:', error.value.message)
  if (data.value) applyBootstrap(data.value)
})
