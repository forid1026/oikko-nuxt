<script setup lang="ts">
import { site } from '~/data/site'
import type { TeamGroup, TeamMember } from '~/data/team'

usePageSeo({
  title: 'আমাদের টিম',
  description: 'ঐক্যের প্রতিষ্ঠাতা, কার্যনির্বাহী কমিটি ও সদস্যবৃন্দ, যাদের হাত ধরে প্রতিটি কাজ এগিয়ে যায়।',
})

// টিম API (/v1/team) থেকে আসে, শুধু এই পেজে (প্রতিটি পেজে পুরো তালিকা যায় না)।
// lazy: পেজ আগে খোলে, তালিকা আসা পর্যন্ত skeleton।
type TeamResponse = { founders: TeamMember[]; executives: TeamMember[]; members: TeamMember[] }
const { data, status } = await useLazyAsyncData('team', () => apiGet<TeamResponse>('/team'))
const loading = computed(() => status.value === 'pending' && !data.value)
const founders = computed(() => data.value?.founders ?? [])
const executives = computed(() => data.value?.executives ?? [])
const members = computed(() => data.value?.members ?? [])

// সার্চ ও ফিল্টার সবসময় থাকে। সদস্য বেশি হলে প্রথমে ১২ জন, "আরও দেখুন" বাটনে আরও ১২ জন।
const PAGE = 12
const query = ref('')
const group = ref<'all' | TeamGroup>('all')
const visible = ref(PAGE)

const matches = (m: TeamMember) => {
  const q = query.value.trim().toLowerCase()
  return !q || [m.name, m.nameEn, m.role].some((s) => s.toLowerCase().includes(q))
}
// পুরো টিম এক "কাঁথা"য়: আগে প্রতিষ্ঠাতা, তারপর কমিটি, তারপর সদস্য
const pick = (key: TeamGroup, list: TeamMember[]) => (group.value === 'all' || group.value === key ? list.filter(matches) : [])
const leaders = computed(() => [...pick('founder', founders.value), ...pick('executive', executives.value)])
const memberList = computed(() => pick('member', members.value))
const shown = computed(() => [...leaders.value, ...memberList.value.slice(0, visible.value)])
const total = computed(() => leaders.value.length + memberList.value.length)

// প্রতিটি টুকরোর নাম-পট্টির রঙ (সব জোড়াই পড়ার মতো contrast)
const tones = ['bg-blue text-white', 'bg-pink text-white', 'bg-green-700 text-white', 'bg-orange text-navy', 'bg-sky-700 text-white']

// পুরো তালিকা দেখালে প্রতিষ্ঠাতার টুকরো বড় (২×২); খোঁজা বা ফিল্টারে সব টুকরো সমান
const featured = computed(() => group.value === 'all' && !query.value.trim())
const isLarge = (m: TeamMember) => featured.value && m.group === 'founder'

// "আপনার জায়গা" টুকরো সারির ফাঁকা ঘর ভরে; ফাঁকা না থাকলে পুরো সারি নেয়
const inviteSpan = computed(() => {
  if (!featured.value) return 'col-span-full'
  const cells = shown.value.reduce((n, m) => n + (isLarge(m) ? 4 : 1), 0)
  // মোবাইলে প্রতিষ্ঠাতা ২ ঘর চওড়া, উচ্চতায় ১ সারি
  const small = shown.value.filter((m) => !isLarge(m)).length
  const mobile = small % 2 ? 'col-span-1' : 'col-span-2'
  const wide = ['lg:col-span-4', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'][cells % 4]
  return `${mobile} ${cells < 8 && cells % 4 === 1 ? 'lg:col-span-1' : wide}`
})

// ফিল্টার-বাটন: শুধু যে দলে সদস্য আছে সেগুলো
const tabs = computed(() => {
  const all: { key: 'all' | TeamGroup; label: string; count: number }[] = [
    { key: 'all', label: 'সবাই', count: founders.value.length + executives.value.length + members.value.length },
    { key: 'founder', label: 'প্রতিষ্ঠাতা', count: founders.value.length },
    { key: 'executive', label: 'কার্যনির্বাহী কমিটি', count: executives.value.length },
    { key: 'member', label: 'সদস্যবৃন্দ', count: members.value.length },
  ]
  return all.filter((t) => t.key === 'all' || t.count > 0)
})

watch([query, group], () => (visible.value = PAGE))
function reset() {
  query.value = ''
  group.value = 'all'
}
</script>

<template>
  <div>
    <PageHero
      title="আমাদের টিম"
      subtitle="ঐক্য মানে একসাথে চলা। এখানে তাদের সাথে পরিচিত হোন, যারা প্রতিদিন মানুষের পাশে আছেন।"
      :crumbs="[{ label: 'হোম', to: '/' }, { label: 'টিম' }]"
    />

    <section class="section bg-kantha" aria-labelledby="team-title">
      <div class="container-page !max-w-5xl">
        <h2 id="team-title" class="sr-only">টিমের সদস্য</h2>

        <!-- ফিল্টার ও সার্চ -->
        <div class="flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between">
          <div class="flex flex-wrap gap-2" role="group" aria-label="দল অনুযায়ী ফিল্টার">
            <button
              v-for="t in tabs"
              :key="t.key"
              type="button"
              class="cursor-pointer rounded-full border-2 px-4 py-1.5 font-medium transition-colors duration-200"
              :class="group === t.key ? 'border-blue bg-blue text-white' : 'border-blue/20 bg-white text-navy hover:border-blue'"
              :aria-pressed="group === t.key"
              @click="group = t.key"
            >
              {{ t.label }} <span class="ml-1 text-sm opacity-80">({{ toBn(t.count) }})</span>
            </button>
          </div>
          <div class="relative w-full md:max-w-64">
            <label for="team-search" class="sr-only">নাম বা পদবী দিয়ে খুঁজুন</label>
            <AppIcon name="search" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy/60" />
            <input
              id="team-search"
              v-model="query"
              type="search"
              placeholder="নাম বা পদবী দিয়ে খুঁজুন"
              class="w-full rounded-full border border-blue/20 bg-white py-2.5 pl-12 pr-4 outline-none transition focus:border-blue focus:ring-2 focus:ring-sky"
            />
          </div>
        </div>
        <p class="sr-only" aria-live="polite">{{ toBn(total) }} জন পাওয়া গেছে</p>

        <!-- টিমের কাঁথা -->
        <TeamSkeleton v-if="loading" class="mt-6" />
        <ul v-else-if="total" class="mt-6 grid grid-cols-2 gap-3 rounded-[2rem] bg-white p-3 shadow-card-hover lg:grid-cols-4">
          <li v-for="(m, i) in shown" :key="m.name" :class="isLarge(m) ? 'col-span-2 aspect-[4/5] lg:row-span-2 lg:aspect-auto' : 'aspect-[4/5]'">
            <TeamPatch :member="m" :tone="tones[i % tones.length] ?? ''" :large="isLarge(m)" />
          </li>
          <li :class="inviteSpan">
            <div class="flex h-full min-h-56 flex-col items-center justify-center gap-3 rounded-[22px] border-[3px] border-dashed border-blue/40 bg-surface px-4 py-8 text-center">
              <h3 class="balance !text-xl text-blue md:!text-2xl">এই কাঁথায় আপনার জায়গা খালি আছে</h3>
              <p class="balance text-navy/80">সময় বা দক্ষতা, যা-ই দিতে পারেন।</p>
              <div class="flex flex-wrap justify-center gap-3">
                <NuxtLink :to="{ path: '/join', query: { type: 'volunteer' } }" class="btn btn-primary">স্বেচ্ছাসেবী হোন</NuxtLink>
                <a :href="site.facebookGroup" target="_blank" rel="noopener noreferrer" class="btn btn-outline"><AppIcon name="users" :size="18" /> ফেসবুক গ্রুপ</a>
              </div>
            </div>
          </li>
        </ul>

        <div v-else class="card mx-auto mt-6 max-w-md p-10 text-center">
          <p class="text-lg font-semibold">কাউকে খুঁজে পাওয়া যায়নি</p>
          <p class="mt-2 text-navy/75">অন্য নাম বা দল দিয়ে চেষ্টা করুন।</p>
          <button type="button" class="btn btn-outline mt-5" @click="reset">সবাইকে দেখুন</button>
        </div>

        <div v-if="memberList.length > visible" class="mt-8 text-center">
          <button type="button" class="btn btn-outline" @click="visible += PAGE">আরও দেখুন ({{ toBn(memberList.length - visible) }} জন)</button>
        </div>
      </div>
    </section>
  </div>
</template>
