<script setup lang="ts">
import { founder } from '~/data/founder'
import { site } from '~/data/site'

// "তেঁতুলিয়া থেকে চিঠি": প্রতিষ্ঠাতার উক্তি ডাকটিকিট ও সিলমোহরসহ একটি চিঠিতে।
// উক্তি বসানো না থাকলে চিঠিতে স্পষ্ট লেখা থাকে যে কথাটি আসছে; তার নামে বানানো কোনো উক্তি দেখানো হয় না।
const hasQuote = isFilled(founder.pullQuote)
const sections = founder.sections.map((s) => ({ ...s, paragraphs: s.paragraphs.filter((p) => isFilled(p)) })).filter((s) => s.paragraphs.length)
</script>

<template>
  <section id="founder" class="section overflow-x-clip" aria-labelledby="founder-title">
    <div class="container-page">
      <Reveal class="mx-auto max-w-4xl">
        <figure class="letter relative rounded-2xl px-6 pb-8 pt-7 shadow-card-hover sm:px-10 md:px-14 md:pb-12 md:pt-10">
          <span class="stitch absolute inset-x-6 top-0 !h-1.5" aria-hidden="true" />

          <div class="flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between md:gap-14">
            <div class="md:flex-1">
              <h2 id="founder-title" class="!text-3xl md:!text-4xl">তেঁতুলিয়া থেকে চিঠি</h2>
              <p class="mt-1 text-navy/70">প্রতিষ্ঠাতার নিজের কথা</p>
              <blockquote v-if="hasQuote" class="mt-8 text-2xl leading-[1.9] text-navy md:text-3xl md:leading-[1.8]">“{{ founder.pullQuote }}”</blockquote>
              <p v-else class="mt-8 text-xl leading-[1.9] text-navy/60 md:text-2xl">{{ founder.name }}-এর নিজের লেখা কথা শীঘ্রই এই চিঠিতে আসছে।</p>
            </div>

            <!-- ডাকটিকিটে প্রতিষ্ঠাতার ছবি, তার উপর সিলমোহর -->
            <div class="relative self-center md:self-start">
              <div class="rotate-3 drop-shadow-lg">
                <div class="stamp">
                  <NuxtImg :src="founder.photo" :alt="founder.photoAlt" width="176" height="208" sizes="sm:176px" loading="lazy" class="block h-52 w-44 object-cover object-top" />
                </div>
              </div>
              <div class="postmark absolute -bottom-6 -left-12 flex h-28 w-28 -rotate-12 flex-col items-center justify-center rounded-full text-center font-bold leading-tight" aria-hidden="true">
                <span class="text-sm">তেঁতুলিয়া</span>
                <span class="text-2xl">{{ toBn(site.foundedYear) }}</span>
                <span class="text-sm">পঞ্চগড়</span>
              </div>
            </div>
          </div>

          <figcaption class="mt-8 flex flex-col items-end border-t-2 border-dashed border-blue/25 pt-5 text-right">
            <span class="text-2xl font-semibold text-blue">{{ founder.name }}</span>
            <span class="text-navy/70">{{ founder.role }}</span>
          </figcaption>
        </figure>
      </Reveal>

      <div v-if="sections.length" class="mx-auto mt-12 max-w-3xl space-y-8">
        <div v-for="s in sections" :key="s.title">
          <h3 class="text-blue">{{ s.title }}</h3>
          <p v-for="(p, i) in s.paragraphs" :key="i" class="mt-2 text-lg text-navy/90">{{ p }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* রুল টানা চিঠির কাগজ */
.letter {
  background-color: #fff;
  background-image: repeating-linear-gradient(to bottom, transparent 0 43px, rgba(6, 79, 128, 0.07) 43px 44px);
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
