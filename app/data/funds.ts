import { reactive } from 'vue'
import type { ProjectCategory } from './categories'

// দানের তহবিল। হোম, /funds, /donate ও দ্রুত দান ফর্ম এই তালিকা থেকেই আসে।
// TODO: তহবিলগুলো আপনাদের প্রকল্পের ক্যাটাগরি থেকে সাজানো। যে তহবিলের আলাদা হিসাব রাখেন না,
// সেটি মুছে দিন: দাতা যে তহবিল বেছে নেবেন, টাকা সেই কাজেই লাগবে বলে ধরে নেবেন।
// image: public/img/funds/-এ ছবি রেখে '/img/funds/নাম.jpg' দিন (ঐচ্ছিক)

export interface Fund {
  slug: string
  title: string
  summary: string
  category: ProjectCategory | 'general'
  image?: string
}

export const funds: Fund[] = reactive([
  { slug: 'general', title: 'সাধারণ তহবিল', category: 'general', summary: 'যে কাজে যখন বেশি প্রয়োজন, সেখানেই এই তহবিলের টাকা ব্যবহার হয়।' },
  { slug: 'education', title: 'শিক্ষা তহবিল', category: 'education', summary: 'গরিব শিক্ষার্থীদের বৃত্তি ও শিক্ষাসামগ্রী, যেন অভাবে পড়া থেমে না যায়।' },
  { slug: 'food', title: 'খাদ্য সহায়তা তহবিল', category: 'food', summary: 'ঈদে ও প্রয়োজনের সময় অসহায় পরিবারের ঘরে খাবার পৌঁছে দিতে।' },
  { slug: 'winter', title: 'শীতবস্ত্র তহবিল', category: 'clothing', summary: 'উত্তরের জনপদে শীতার্ত মানুষের হাতে গরম কাপড় তুলে দিতে।' },
  { slug: 'disaster', title: 'দুর্যোগ সহায়তা তহবিল', category: 'disaster', summary: 'বন্যা ও অন্য দুর্যোগে খাবার, বিশুদ্ধ পানি ও জরুরি সামগ্রী পৌঁছাতে।' },
  { slug: 'self-reliance', title: 'স্বাবলম্বী তহবিল', category: 'selfreliance', summary: 'পরিবারকে নিজের আয়ের পথ গড়ে নিতে সহায়তা করতে।' },
])

export const findFund = (slug: unknown): Fund | undefined => funds.find((f) => f.slug === slug)

/** দ্রুত বেছে নেওয়ার টাকার অঙ্ক */
export const quickAmounts: number[] = reactive([100, 500, 1000, 5000])
