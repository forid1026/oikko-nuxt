<script setup lang="ts">
const email = ref('')
const error = ref('')
const { status, mailtoHref, send } = useFormSubmit()

function submit() {
  error.value = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'সঠিক ইমেইল লিখুন।'
  if (!error.value) send('খবর পেতে চাই', { 'ইমেইল': email.value, 'অনুরোধ': 'ঐক্যের কাজের খবর ইমেইলে পাঠাবেন।' }, '', {
      path: '/newsletter',
      body: { email: email.value.trim() },
    })
}
</script>

<template>
  <section class="pb-14" aria-labelledby="news-title">
    <div class="container-page">
      <div class="relative isolate overflow-hidden rounded-2xl bg-blue px-6 py-10 text-center text-white">
        <span class="stitch-frame" aria-hidden="true" />
        <div class="relative">
          <h2 id="news-title" class="balance !text-3xl !text-white">কাজের খবর ইমেইলে পান</h2>
          <p v-if="status === 'sent'" class="mt-4 text-lg" role="status">ধন্যবাদ, আপনার ইমেইল পেয়েছি।</p>
          <template v-else>
            <form class="mx-auto mt-5 flex max-w-md flex-col gap-2 sm:flex-row" novalidate @submit.prevent="submit">
              <label for="news-email" class="sr-only">আপনার ইমেইল</label>
              <input id="news-email" v-model="email" type="email" autocomplete="email" placeholder="আপনার ইমেইল" class="field !mt-0 flex-1" :aria-invalid="!!error" aria-describedby="news-err" />
              <button type="submit" class="btn btn-donate" :disabled="status === 'sending'">{{ status === 'sending' ? 'পাঠানো হচ্ছে…' : 'যুক্ত হোন' }}</button>
            </form>
            <p id="news-err" class="mt-2 text-sm" role="alert">{{ error }}</p>
            <p v-if="status === 'mailto' || status === 'error'" class="mt-1" role="status">
              অনুরোধটি এখনো পাঠানো হয়নি। <a :href="mailtoHref" class="font-semibold underline underline-offset-4">ইমেইল খুলে Send চাপুন</a>।
            </p>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
