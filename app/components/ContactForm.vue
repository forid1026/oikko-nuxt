<script setup lang="ts">
// পাঠানোর পথ composables/useFormSubmit.ts-এ (oikko-api: POST /v1/contact)।
const form = reactive({ name: '', contact: '', subject: '', message: '', _gotcha: '' })
const errors = reactive<Record<'name' | 'contact' | 'subject' | 'message', string>>({ name: '', contact: '', subject: '', message: '' })
const { status, mailtoHref, messageText, errorText, send, reset } = useFormSubmit()

function validate() {
  errors.name = form.name.trim().length < 2 ? 'অনুগ্রহ করে আপনার নাম লিখুন।' : ''
  const c = form.contact.trim()
  errors.contact = !c
    ? 'ইমেইল বা ফোন নম্বর দিন, যেন আপনাকে উত্তর দিতে পারি।'
    : isContact(c)
      ? ''
      : 'সঠিক ইমেইল বা ফোন নম্বর লিখুন।'
  errors.subject = form.subject.trim().length < 3 ? 'বিষয় লিখুন।' : ''
  errors.message = form.message.trim().length < 10 ? 'বার্তাটি অন্তত কয়েকটি শব্দে লিখুন।' : ''
  return !Object.values(errors).some(Boolean)
}

function submit() {
  if (!validate()) return
  send(form.subject.trim(), { 'নাম': form.name, 'যোগাযোগ': form.contact, 'বিষয়': form.subject, 'বার্তা': form.message }, form._gotcha, {
    path: '/contact',
    body: { name: form.name, contact: form.contact, subject: form.subject, message: form.message },
  })
}
</script>

<template>
  <FormResult v-if="status === 'sent' || status === 'mailto' || status === 'error'" :status="status" :mailto-href="mailtoHref" :message-text="messageText" :error-text="errorText" @reset="reset" />

  <form v-else class="card space-y-4 p-5 md:p-7" novalidate @submit.prevent="submit">
    <div>
      <label for="cf-name" class="font-semibold">আপনার নাম</label>
      <input id="cf-name" v-model="form.name" type="text" autocomplete="name" class="field" :aria-invalid="!!errors.name" aria-describedby="cf-name-err" />
      <p id="cf-name-err" class="mt-1 text-sm text-pink" role="alert">{{ errors.name }}</p>
    </div>
    <div>
      <label for="cf-contact" class="font-semibold">ইমেইল বা ফোন নম্বর</label>
      <input id="cf-contact" v-model="form.contact" type="text" autocomplete="email" class="field" :aria-invalid="!!errors.contact" aria-describedby="cf-contact-err" />
      <p id="cf-contact-err" class="mt-1 text-sm text-pink" role="alert">{{ errors.contact }}</p>
    </div>
    <div>
      <label for="cf-subject" class="font-semibold">বিষয়</label>
      <input id="cf-subject" v-model="form.subject" type="text" class="field" :aria-invalid="!!errors.subject" aria-describedby="cf-subject-err" />
      <p id="cf-subject-err" class="mt-1 text-sm text-pink" role="alert">{{ errors.subject }}</p>
    </div>
    <div>
      <label for="cf-message" class="font-semibold">বার্তা</label>
      <textarea id="cf-message" v-model="form.message" rows="5" class="field" :aria-invalid="!!errors.message" aria-describedby="cf-message-err" />
      <p id="cf-message-err" class="mt-1 text-sm text-pink" role="alert">{{ errors.message }}</p>
    </div>

    <!-- spam এড়াতে লুকানো honeypot: মানুষ দেখে না, বট ভরে ফেলে -->
    <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label for="cf-gotcha">এই ঘরটি ফাঁকা রাখুন</label>
      <input id="cf-gotcha" v-model="form._gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off" />
    </div>

    <button type="submit" class="btn btn-primary w-full sm:w-auto" :disabled="status === 'sending'">
      <AppIcon name="mail" :size="18" /> {{ status === 'sending' ? 'পাঠানো হচ্ছে…' : 'বার্তা পাঠান' }}
    </button>
  </form>
</template>
