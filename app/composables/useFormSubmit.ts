import { site } from '~/data/site'

export type SubmitStatus = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

/** কোন API ঠিকানায় কী পাঠাবে, যেমন { path: '/contact', body: { name, contact, ... } } */
export interface ApiTarget {
  path: string
  body: Record<string, unknown>
}

/**
 * সব ফর্ম (যোগাযোগ, যুক্ত হোন, দান নিশ্চিতকরণ, খবর) এক পথে পাঠায়: oikko-api-তে (POST /v1/...)।
 * API না পেলে status 'error': তখন দর্শক ইমেইল অ্যাপে বা লেখা কপি করে পাঠাতে পারেন।
 * api না দিলে সরাসরি ইমেইল অ্যাপ খোলে (status 'mailto': দর্শককে নিজে Send চাপতে হবে)।
 */
export function useFormSubmit() {
  const status = ref<SubmitStatus>('idle')
  const mailtoHref = ref('')
  const messageText = ref('')
  /** API-র ভুলের বার্তা (যেমন ৪২২-এ কোন ঘর ভুল) */
  const errorText = ref('')

  async function send(subject: string, fields: Record<string, string>, honeypot = '', api?: ApiTarget) {
    // honeypot ভরা থাকলে এটি বট। সফল দেখিয়ে চুপচাপ বাদ দিই।
    if (honeypot) {
      status.value = 'sent'
      return
    }
    messageText.value = Object.entries(fields)
      .filter(([, v]) => v.trim())
      .map(([k, v]) => `${k}: ${v.trim()}`)
      .join('\n')
    mailtoHref.value = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageText.value)}`
    errorText.value = ''

    if (!api) {
      status.value = 'mailto'
      window.location.href = mailtoHref.value
      return
    }
    status.value = 'sending'
    try {
      await apiFetch(api.path, { method: 'POST', body: { ...api.body, _gotcha: '' } })
      status.value = 'sent'
    } catch (e: any) {
      const data = e?.data
      const first = data?.errors ? (Object.values(data.errors)[0] as string[] | undefined)?.[0] : undefined
      errorText.value = first || data?.message || ''
      status.value = 'error'
    }
  }

  const reset = () => (status.value = 'idle')

  return { status, mailtoHref, messageText, errorText, send, reset }
}
