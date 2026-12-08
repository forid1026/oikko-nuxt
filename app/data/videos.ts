// হোমের ভিডিও অংশ। youtubeId খালি থাকলে অংশটি প্রকাশিত সাইটে দেখায় না।
// YouTube লিংক https://www.youtube.com/watch?v=abcDEF12345 হলে youtubeId = 'abcDEF12345'
// TODO: আপনাদের কাজের ভিডিওর ID বসান।
import { reactive } from 'vue'

export const video = reactive({
  youtubeId: '' as string,
  title: 'আমাদের কাজ ভিডিওতে',
})
