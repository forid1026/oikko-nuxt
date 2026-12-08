<script setup lang="ts">
import { joinTypes, type JoinType } from '~/data/join'

const route = useRoute()
const router = useRouter()
const type = ref<JoinType['key']>('volunteer')
const form = reactive({ name: '', contact: '', area: '', note: '', _gotcha: '' })
const errors = reactive({ name: '', contact: '', area: '' })
const { status, mailtoHref, messageText, errorText, send, reset } = useFormSubmit()

function fromRoute() {
  const found = joinTypes.find((t) => t.key === route.query.type)
  if (found) type.value = found.key
}
onMounted(fromRoute)
watch(() => route.query.type, fromRoute)

const selected = computed(() => joinTypes.find((t) => t.key === type.value)!)
function choose(key: JoinType['key']) {
  type.value = key
  router.replace({ query: { type: key } })
}

function submit() {
  errors.name = form.name.trim().length < 2 ? 'আপনার নাম লিখুন।' : ''
  errors.contact = isContact(form.contact) ? '' : 'সঠিক মোবাইল নম্বর বা ইমেইল লিখুন।'
  errors.area = form.area.trim().length < 2 ? 'আপনার এলাকা বা জেলার নাম লিখুন।' : ''
  if (errors.name || errors.contact || errors.area) return
  send(
    `যুক্ত হতে চাই: ${selected.value.title}`,
    { 'ধরন': selected.value.title, 'নাম': form.name, 'যোগাযোগ': form.contact, 'এলাকা': form.area, 'বার্তা': form.note },
    form._gotcha,
    { path: '/join', body: { type: type.value, name: form.name, contact: form.contact, area: form.area, note: form.note } },
  )
}
</script>

<template>
  <div>
    <div class="grid gap-3 sm:grid-cols-3" role="group" aria-label="যুক্ত হওয়ার ধরন">
      <button
        v-for="t in joinTypes"
        :key="t.key"
        type="button"
        class="flex cursor-pointer flex-col items-center gap-2 rounded-xl p-4 text-center font-semibold ring-offset-2"
        :class="[t.tone, type === t.key ? 'ring-4 ring-navy' : 'opacity-85 hover:opacity-100']"
        :aria-pressed="type === t.key"
        @click="choose(t.key)"
      >
        <AppIcon :name="t.icon" :size="28" /> {{ t.title }}
      </button>
    </div>

    <div class="mx-auto mt-8 max-w-2xl">
      <FormResult v-if="status === 'sent' || status === 'mailto' || status === 'error'" :status="status" :mailto-href="mailtoHref" :message-text="messageText" :error-text="errorText" @reset="reset" />
      <form v-else class="card space-y-4 p-5 md:p-7" novalidate @submit.prevent="submit">
        <h2 class="!text-2xl">{{ selected.title }}</h2>
        <p class="text-navy/80">{{ selected.text }}</p>
        <div>
          <label for="j-name" class="font-semibold">আপনার নাম</label>
          <input id="j-name" v-model="form.name" type="text" autocomplete="name" class="field" :aria-invalid="!!errors.name" aria-describedby="j-name-err" />
          <p id="j-name-err" class="text-sm text-pink" role="alert">{{ errors.name }}</p>
        </div>
        <div>
          <label for="j-contact" class="font-semibold">মোবাইল বা ইমেইল</label>
          <input id="j-contact" v-model="form.contact" type="text" class="field" :aria-invalid="!!errors.contact" aria-describedby="j-contact-err" />
          <p id="j-contact-err" class="text-sm text-pink" role="alert">{{ errors.contact }}</p>
        </div>
        <div>
          <label for="j-area" class="font-semibold">এলাকা বা জেলা</label>
          <input id="j-area" v-model="form.area" type="text" class="field" :aria-invalid="!!errors.area" aria-describedby="j-area-err" />
          <p id="j-area-err" class="text-sm text-pink" role="alert">{{ errors.area }}</p>
        </div>
        <div>
          <label for="j-note" class="font-semibold">কিছু জানাতে চাইলে (ঐচ্ছিক)</label>
          <textarea id="j-note" v-model="form.note" rows="3" class="field" />
        </div>
        <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label for="j-gotcha">এই ঘরটি ফাঁকা রাখুন</label>
          <input id="j-gotcha" v-model="form._gotcha" type="text" tabindex="-1" autocomplete="off" />
        </div>
        <button type="submit" class="btn btn-primary w-full" :disabled="status === 'sending'">{{ status === 'sending' ? 'পাঠানো হচ্ছে…' : 'আবেদন পাঠান' }}</button>
      </form>
    </div>
  </div>
</template>
