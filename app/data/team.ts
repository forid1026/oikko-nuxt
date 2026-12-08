import { reactive } from 'vue'

// টিমের সদস্যদের তালিকা। নতুন সদস্য যোগ করতে শুধু নিচের তালিকায় একটি { ... } যোগ করুন।
// পেজ আপনাআপনি group ও order দেখে সাজাবে: ১ জন থেকে ১০০+ জন, সবই চলবে।
//
//  group: 'founder' (প্রতিষ্ঠাতা) | 'executive' (কার্যনির্বাহী কমিটি) | 'member' (সদস্য)
//  order: ছোট সংখ্যা আগে আসে (প্রতিটি group-এর ভেতরে)
//  photo: public/img/team/ ফোল্ডারে ছবি রেখে '/img/team/নাম.jpg' লিখুন (ঐচ্ছিক)
//  facebook, quote: ঐচ্ছিক
//  focus: ছবিতে মুখ কোথায় ('অনুভূমিক% উল্লম্ব%'), zoom: দূরের ছবি কাছে আনতে (যেমন 1.35)। দুটোই ঐচ্ছিক

export type TeamGroup = 'founder' | 'executive' | 'member'

export interface TeamMember {
  name: string
  nameEn: string
  role: string
  group: TeamGroup
  order: number
  photo?: string
  facebook?: string
  quote?: string
  focus?: string
  zoom?: number
}

export const team: TeamMember[] = reactive([
  // TODO: নাম যাচাই করুন
  { name: 'হাবিবুর রহমান হেমু', nameEn: 'Habibur Rahman Hemu', role: 'প্রতিষ্ঠাতা', group: 'founder', order: 0, photo: '/img/team/hemu.jpg', focus: '58% 20%' },
  // TODO: নাম যাচাই করুন
  { name: 'হারুন-অর-রশিদ', nameEn: 'Harun ur Rashid', role: 'সভাপতি', group: 'executive', order: 1, photo: '/img/team/harun.jpg', focus: '52% 20%' },
  // TODO: নাম যাচাই করুন
  { name: 'এম. এ. হান্নান', nameEn: 'M.A Hannan', role: 'সহ-সভাপতি', group: 'executive', order: 2, photo: '/img/team/hannan.jpg', focus: '58% 18%', zoom: 1.35 },
  // TODO: নাম যাচাই করুন
  { name: 'জ্যোতি', nameEn: 'Joty', role: 'সহ-সভাপতি', group: 'executive', order: 3 },
  // TODO: নাম ও ইংরেজি বানান যাচাই করুন (ইংরেজি বানান নিশ্চিত নয়: "Faird" নাকি "Farid")
  { name: 'ফারজানা আরজু', nameEn: 'Farjana Arju', role: 'সদস্য', group: 'member', order: 4, photo: '' },
  { name: 'শেখ ফরিদ', nameEn: 'Sheikh Farid', role: 'সদস্য', group: 'member', order: 5, photo: '/img/team/farid.jpg' },
  { name: 'রাজিউল ইসলাম রাজু', nameEn: 'Rajiul Islam', role: 'সদস্য', group: 'member', order: 6, photo: '/img/team/raju.webp' },
])

const byOrder = (a: TeamMember, b: TeamMember) => a.order - b.order || a.name.localeCompare(b.name, 'bn')

export const founders: TeamMember[] = reactive([])
export const executives: TeamMember[] = reactive([])
export const members: TeamMember[] = reactive([])

/** team বদলালে (API থেকে এলে) group অনুযায়ী তালিকা আবার সাজায় */
export function groupTeam() {
  for (const [list, group] of [[founders, 'founder'], [executives, 'executive'], [members, 'member']] as const) {
    list.splice(0, list.length, ...team.filter((m) => m.group === group).sort(byOrder))
  }
}
groupTeam()
