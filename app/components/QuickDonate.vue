<script setup lang="ts">
import { funds } from '~/data/funds'

// hero-র নিচের দ্রুত দান ফর্ম। এখানে কোনো টাকা কাটা হয় না: বেছে নেওয়া তহবিল ও অঙ্ক নিয়ে /donate পেজে যায়।
// মোবাইল/ইমেইল URL-এ যায় না (history বা log-এ যেন না থাকে), শুধু মেমরিতে থাকে।
const router = useRouter()
const draftContact = useState('donor-contact', () => '')
const form = reactive({ fund: 'general', contact: '', amount: '' })
const errors = reactive({ contact: '', amount: '' })

function submit() {
  const amount = parseAmount(form.amount)
  errors.contact = form.contact.trim() && !isContact(form.contact) ? 'সঠিক মোবাইল নম্বর বা ইমেইল লিখুন।' : ''
  errors.amount = amount === null ? 'টাকার অঙ্ক লিখুন, যেমন ৫০০।' : ''
  if (errors.contact || errors.amount) return
  draftContact.value = form.contact.trim()
  router.push({ path: '/donate', query: { fund: form.fund, amount: String(amount) } })
}
</script>

<template>
  <section class="relative z-30 -mt-16 md:-mt-18" aria-labelledby="quick-title">
    <div class="container-page">
      <form class="mx-auto max-w-5xl rounded-2xl border-2 border-orange bg-white p-5 shadow-card-hover md:p-6" novalidate @submit.prevent="submit">
        <h2 id="quick-title" class="text-center !text-2xl">আপনার দান পৌঁছে দিন</h2>
        <div class="mt-4 grid items-start gap-3 md:grid-cols-[1.2fr_1.3fr_1fr_auto]">
          <div>
            <label for="q-fund" class="text-sm font-semibold">তহবিল</label>
            <select id="q-fund" v-model="form.fund" class="field">
              <option v-for="f in funds" :key="f.slug" :value="f.slug">{{ f.title }}</option>
            </select>
          </div>
          <div>
            <label for="q-contact" class="text-sm font-semibold">মোবাইল বা ইমেইল (ঐচ্ছিক)</label>
            <input id="q-contact" v-model="form.contact" type="text" class="field" placeholder="01XXXXXXXXX" :aria-invalid="!!errors.contact" aria-describedby="q-contact-err" />
            <p id="q-contact-err" class="text-sm text-pink" role="alert">{{ errors.contact }}</p>
          </div>
          <div>
            <label for="q-amount" class="text-sm font-semibold">পরিমাণ (টাকা)</label>
            <input id="q-amount" v-model="form.amount" type="text" inputmode="numeric" class="field" placeholder="৳ ৫০০" :aria-invalid="!!errors.amount" aria-describedby="q-amount-err" />
            <p id="q-amount-err" class="text-sm text-pink" role="alert">{{ errors.amount }}</p>
          </div>
          <button type="submit" class="btn btn-primary md:mt-7">দান করুন</button>
        </div>
        <p class="mt-3 text-center text-sm text-navy/75">
          পরের পেজে বিকাশ, নগদ, রকেট ও ব্যাংকের তথ্য পাবেন।
          <NuxtLink to="/blog/safe-donation" class="font-semibold text-blue underline underline-offset-4">নিরাপদে দান করার নিয়ম</NuxtLink>
        </p>
      </form>
    </div>
  </section>
</template>
