<script setup lang="ts">
import { mobileBanking } from '~/data/donation'
import { findFund, funds, quickAmounts } from '~/data/funds'

// দানের পুরো পথ: ১) তহবিল ও অঙ্ক বেছে নিন ২) নিজের অ্যাপ থেকে টাকা পাঠান ৩) ট্রানজেকশন আইডি জানান।
// এই সাইটে কোনো টাকা লেনদেন হয় না।
const route = useRoute()

const form = reactive({ fund: 'general', amount: '', method: 'bkash', name: '', contact: '', trx: '', _gotcha: '' })
const errors = reactive({ amount: '', contact: '', trx: '' })
const { status, mailtoHref, messageText, errorText, send, reset } = useFormSubmit()

// static সাইটে server query জানে না, তাই mount-এর পরে URL থেকে মান বসে
function fromRoute() {
  const f = findFund(route.query.fund)
  if (f) form.fund = f.slug
  const a = typeof route.query.amount === 'string' ? parseAmount(route.query.amount) : null
  if (a !== null) form.amount = String(a)
}
onMounted(fromRoute)
watch(() => route.query, fromRoute)

const methods = [...mobileBanking.map((m) => ({ id: m.id as string, name: m.name })), { id: 'bank', name: 'ব্যাংক' }]
const mobile = computed(() => mobileBanking.find((m) => m.id === form.method))
const amount = computed(() => parseAmount(form.amount))

function submit() {
  errors.amount = amount.value === null ? 'কত টাকা পাঠিয়েছেন, লিখুন।' : ''
  errors.contact = isContact(form.contact) ? '' : 'সঠিক মোবাইল নম্বর বা ইমেইল লিখুন।'
  errors.trx = form.trx.trim().length < 4 ? 'ট্রানজেকশন আইডি বা ব্যাংকের রেফারেন্স লিখুন।' : ''
  if (errors.amount || errors.contact || errors.trx) return
  send(
    'দান নিশ্চিতকরণ',
    {
      'তহবিল': findFund(form.fund)?.title ?? '',
      'পরিমাণ (টাকা)': String(amount.value),
      'মাধ্যম': methods.find((m) => m.id === form.method)?.name ?? '',
      'ট্রানজেকশন আইডি': form.trx,
      'নাম': form.name || 'নাম প্রকাশে অনিচ্ছুক',
      'যোগাযোগ': form.contact,
    },
    form._gotcha,
    {
      path: '/donations',
      body: { fund: form.fund, amount: String(amount.value), method: form.method, trx_id: form.trx, name: form.name, contact: form.contact },
    },
  )
}
</script>

<template>
  <div>
    <FormResult v-if="status === 'sent' || status === 'mailto' || status === 'error'" :status="status" :mailto-href="mailtoHref" :message-text="messageText" :error-text="errorText" @reset="reset" />

    <form v-else class="grid items-start gap-6 lg:grid-cols-2" novalidate @submit.prevent="submit">
      <div class="card space-y-5 p-5 md:p-7">
        <h2 class="!text-2xl">১. টাকা পাঠান</h2>
        <div>
          <label for="d-fund" class="font-semibold">তহবিল</label>
          <select id="d-fund" v-model="form.fund" class="field">
            <option v-for="f in funds" :key="f.slug" :value="f.slug">{{ f.title }}</option>
          </select>
          <p class="mt-1 text-sm text-navy/75">{{ findFund(form.fund)?.summary }}</p>
        </div>
        <div>
          <label for="d-amount" class="font-semibold">পরিমাণ (টাকা)</label>
          <input id="d-amount" v-model="form.amount" type="text" inputmode="numeric" class="field" placeholder="৳ ৫০০" :aria-invalid="!!errors.amount" aria-describedby="d-amount-err" />
          <p id="d-amount-err" class="text-sm text-pink" role="alert">{{ errors.amount }}</p>
          <div class="mt-2 flex flex-wrap gap-2" role="group" aria-label="দ্রুত অঙ্ক বেছে নিন">
            <button
              v-for="q in quickAmounts"
              :key="q"
              type="button"
              class="cursor-pointer rounded-lg border px-3 py-1.5 font-semibold"
              :class="amount === q ? 'border-blue bg-blue text-white' : 'border-blue/20 bg-white text-blue hover:border-blue'"
              :aria-pressed="amount === q"
              @click="form.amount = String(q)"
            >
              ৳{{ formatBn(q) }}
            </button>
          </div>
        </div>
        <fieldset>
          <legend class="font-semibold">মাধ্যম</legend>
          <div class="mt-2 grid grid-cols-4 gap-2">
            <label
              v-for="m in methods"
              :key="m.id"
              class="cursor-pointer rounded-lg border-2 px-2 py-2 text-center font-semibold has-focus-visible:outline-3 has-focus-visible:outline-sky-700"
              :class="form.method === m.id ? 'border-blue bg-surface text-blue' : 'border-blue/15 bg-white'"
            >
              <input v-model="form.method" type="radio" name="method" :value="m.id" class="sr-only" />
              {{ m.name }}
            </label>
          </div>
        </fieldset>
        <div class="rounded-xl border-2 border-dashed border-blue/30 bg-surface p-4" aria-live="polite">
          <template v-if="mobile">
            <p class="text-sm text-navy/75">{{ mobile.name }} নম্বর<template v-if="isFilled(mobile.accountType)"> ({{ mobile.accountType }})</template></p>
            <div class="mt-1 flex flex-wrap items-center justify-between gap-3">
              <p class="text-2xl font-bold text-blue">{{ mobile.number }}</p>
              <CopyButton :key="mobile.id" :text="mobile.copyValue" label="নম্বর কপি" />
            </div>
          </template>
          <p v-else>ব্যাংকের অ্যাকাউন্টের তথ্য <a href="#bank" class="font-semibold text-blue underline underline-offset-4">নিচে দেওয়া আছে</a>।</p>
        </div>
      </div>

      <div class="card space-y-4 p-5 md:p-7">
        <h2 class="!text-2xl">২. আমাদের জানান</h2>
        <p class="text-navy/80">টাকা পাঠানোর পর নিচের তথ্য দিন, যেন আমরা আপনার দানটি মিলিয়ে দেখতে পারি।</p>
        <div>
          <label for="d-trx" class="font-semibold">ট্রানজেকশন আইডি</label>
          <input id="d-trx" v-model="form.trx" type="text" autocomplete="off" class="field" :aria-invalid="!!errors.trx" aria-describedby="d-trx-err" />
          <p id="d-trx-err" class="text-sm text-pink" role="alert">{{ errors.trx }}</p>
        </div>
        <div>
          <label for="d-name" class="font-semibold">আপনার নাম (ঐচ্ছিক)</label>
          <input id="d-name" v-model="form.name" type="text" autocomplete="name" class="field" />
        </div>
        <div>
          <label for="d-contact" class="font-semibold">মোবাইল বা ইমেইল</label>
          <input id="d-contact" v-model="form.contact" type="text" class="field" :aria-invalid="!!errors.contact" aria-describedby="d-contact-err" />
          <p id="d-contact-err" class="text-sm text-pink" role="alert">{{ errors.contact }}</p>
        </div>
        <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label for="d-gotcha">এই ঘরটি ফাঁকা রাখুন</label>
          <input id="d-gotcha" v-model="form._gotcha" type="text" tabindex="-1" autocomplete="off" />
        </div>
        <button type="submit" class="btn btn-primary w-full" :disabled="status === 'sending'">{{ status === 'sending' ? 'পাঠানো হচ্ছে…' : 'দানের তথ্য পাঠান' }}</button>
        <p class="text-sm text-navy/75">PIN, OTP বা পাসওয়ার্ড কখনো লিখবেন না। আমাদের এগুলো লাগে না।</p>
      </div>
    </form>
  </div>
</template>
