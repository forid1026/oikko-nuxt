import type { IconName } from '~/components/AppIcon.vue'

// "আমাদের সাথে যুক্ত হোন": হোমের রঙিন টাইল ও /join পেজের ফর্ম।
// TODO: যে ধরনের সদস্যপদ আপনাদের নেই, সেটি মুছে দিন। চাঁদা বা শর্ত থাকলে text-এ লিখুন।
export interface JoinType {
  key: 'regular-donor' | 'donor-member' | 'volunteer' | 'promoter'
  title: string
  text: string
  icon: IconName
  /** টাইলের রঙ (contrast-নিরাপদ জোড়া) */
  tone: string
}

export const joinTypes: JoinType[] = [
  { key: 'regular-donor', title: 'নিয়মিত দাতা', text: 'প্রতি মাসে বা নির্দিষ্ট সময় পরপর নিজের সাধ্যমতো দান করতে চান।', icon: 'heart', tone: 'bg-blue text-white' },
  { key: 'donor-member', title: 'দাতা সদস্য', text: 'সংগঠনের সদস্য হয়ে দীর্ঘমেয়াদে পাশে থাকতে চান।', icon: 'gift', tone: 'bg-sky text-navy' },
  { key: 'volunteer', title: 'স্বেচ্ছাসেবী', text: 'সময় ও শ্রম দিয়ে মাঠের কাজে অংশ নিতে চান।', icon: 'users', tone: 'bg-orange text-navy' },
  { key: 'promoter', title: 'প্রচার সহযোগী', text: 'লেখা, ছবি, ডিজাইন বা শেয়ারের মাধ্যমে কাজের কথা ছড়িয়ে দিতে চান।', icon: 'megaphone', tone: 'bg-pink text-white' },
]
