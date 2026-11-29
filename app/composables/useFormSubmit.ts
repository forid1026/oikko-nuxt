import { site } from '~/data/site'

export type SubmitStatus = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

/**
 * সব ফর্ম (যোগাযোগ, যুক্ত হোন, দান নিশ্চিতকরণ, newsletter) এক পথে পাঠায়।
 * Formspree ID বসানো থাকলে সরাসরি পাঠায়। না থাকলে দর্শকের ইমেইল অ্যাপে লেখা বসিয়ে খোলে:
 * তখন status 'mailto', অর্থাৎ দর্শককে নিজে Send চাপতে হবে ("পাঠানো হয়েছে" বলা যাবে না)।
 */
export function useFormSubmit() {
  const status = ref<SubmitStatus>('idle')
  const mailtoHref = ref('')
  const messageText = ref('')
  const configured = !site.formspreeEndpoint.includes('[YOUR_ID]')

  async function send(subject: string, fields: Record<string, string>, honeypot = '') {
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

    if (!configured) {
      status.value = 'mailto'
      window.location.href = mailtoHref.value
      return
    }
    status.value = 'sending'
    try {
      await $fetch(site.formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: { _subject: subject, ...fields },
      })
      status.value = 'sent'
    } catch {
      status.value = 'error'
    }
  }

  const reset = () => (status.value = 'idle')

  return { status, mailtoHref, messageText, send, reset }
}
