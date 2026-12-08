<script setup lang="ts">
import { founder } from '~/data/founder'
import { site } from '~/data/site'

// "তেঁতুলিয়া থেকে চিঠি": প্রতিষ্ঠাতার উক্তি ডাকটিকিট ও সিলমোহরসহ একটি চিঠিতে।
// উক্তি বসানো না থাকলে চিঠিতে স্পষ্ট লেখা থাকে যে কথাটি আসছে; তার নামে বানানো কোনো উক্তি দেখানো হয় না।
const hasQuote = isFilled(founder.pullQuote)
const sections = founder.sections.map((s) => ({ ...s, paragraphs: s.paragraphs.filter((p) => isFilled(p)) })).filter((s) => s.paragraphs.length)
</script>

<template>
  <section id="founder" class="overflow-x-clip py-12 md:py-16" aria-labelledby="founder-title">
    <div class="container-page">
      <Reveal class="mx-auto max-w-3xl">
        <figure class="letter relative rounded-2xl p-6 shadow-card-hover md:p-8">
          <span class="stitch absolute inset-x-6 top-0 !h-1" aria-hidden="true" />

          <div class="flex flex-col items-center gap-7 md:flex-row md:items-start md:gap-8">
            <!-- ডাকটিকিটে প্রতিষ্ঠাতার ছবি, তার উপর সিলমোহর -->
            <div class="relative shrink-0">
              <div class="-rotate-3 drop-shadow-md">
                <div class="stamp">
                  <NuxtImg :src="founder.photo" :alt="founder.photoAlt" width="144" height="172" sizes="sm:144px" loading="lazy" class="block h-[10.75rem] w-36 object-cover object-top" />
                </div>
              </div>
              <div class="postmark absolute -bottom-5 -right-5 flex h-20 w-20 -rotate-12 flex-col items-center justify-center rounded-full text-center font-bold leading-tight" aria-hidden="true">
                <span class="text-xs">তেঁতুলিয়া</span>
                <span class="text-lg leading-tight">{{ toBn(site.foundedYear) }}</span>
                <span class="text-xs">পঞ্চগড়</span>
              </div>
            </div>

            <div class="min-w-0 flex-1 text-center md:text-left">
              <h2 id="founder-title" class="!text-2xl md:!text-3xl">তেঁতুলিয়া থেকে চিঠি</h2>
              <blockquote v-if="hasQuote" class="mt-3 text-lg leading-[1.85] text-navy md:text-xl">“{{ founder.pullQuote }}”</blockquote>
              <p v-else class="mt-3 text-lg text-navy/60">{{ founder.name }}-এর নিজের লেখা কথা শীঘ্রই এই চিঠিতে আসছে।</p>
              <figcaption class="mt-4 border-t-2 border-dashed border-blue/20 pt-3 md:text-right">
                <span class="block text-xl font-semibold text-blue">{{ founder.name }}</span>
                <span class="block text-sm text-navy/70">{{ founder.role }}</span>
              </figcaption>
            </div>
          </div>

          <!-- বাকি চিঠি চাইলে খুলে পড়া যায় -->
          <details v-if="sections.length" class="group mt-6 text-left">
            <summary class="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-lg border-2 border-blue/30 bg-white px-4 py-1.5 font-semibold text-blue hover:bg-surface [&::-webkit-details-marker]:hidden">
              <span class="group-open:hidden">পুরো চিঠি পড়ুন</span>
              <span class="hidden group-open:inline">চিঠি গুটিয়ে রাখুন</span>
            </summary>
            <div class="mt-5 space-y-5">
              <div v-for="s in sections" :key="s.title">
                <h3 class="!text-lg text-blue">{{ s.title }}</h3>
                <p v-for="(p, i) in s.paragraphs" :key="i" class="mt-1 text-navy/90">{{ p }}</p>
              </div>
            </div>
          </details>
        </figure>
      </Reveal>
    </div>
  </section>
</template>

<style scoped>
/* রুল টানা চিঠির কাগজ */
.letter {
  background-color: #fff;
  background-image: repeating-linear-gradient(to bottom, transparent 0 35px, rgba(6, 79, 128, 0.05) 35px 36px);
}
/* ডাকটিকিটের ছিদ্র-কাটা কিনারা */
.stamp {
  --r: 5px;
  padding: calc(var(--r) * 2);
  background: #fff;
  -webkit-mask:
    radial-gradient(var(--r), #0000 98%, #000) round calc(var(--r) * -1.5) calc(var(--r) * -1.5) / calc(var(--r) * 3) calc(var(--r) * 3),
    linear-gradient(#000 0 0) content-box;
  mask:
    radial-gradient(var(--r), #0000 98%, #000) round calc(var(--r) * -1.5) calc(var(--r) * -1.5) / calc(var(--r) * 3) calc(var(--r) * 3),
    linear-gradient(#000 0 0) content-box;
}
.postmark {
  color: var(--color-pink);
  border: 3px double currentColor;
  outline: 1px dashed currentColor;
  outline-offset: 4px;
  background: rgba(255, 255, 255, 0.82);
}
</style>
