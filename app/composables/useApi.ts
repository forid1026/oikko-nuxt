/**
 * oikko-api (Laravel) থেকে ডাটা আনার $fetch। ঠিকানা: NUXT_PUBLIC_API_BASE (nuxt.config.ts দেখুন)।
 * API সব উত্তর { data: ... } আকারে দেয়; apiGet সরাসরি data ফেরত দেয়।
 */
export function apiFetch<T = unknown>(path: string, options: Parameters<typeof $fetch>[1] = {}) {
  const config = useRuntimeConfig().public
  if (config.staticDemo) return staticApi(path, options) as Promise<T>
  const base = config.apiBase as string
  return $fetch<T>(path, { baseURL: base, headers: { Accept: 'application/json' }, ...options } as any) as Promise<T>
}

export async function apiGet<T = unknown>(path: string, query?: Record<string, unknown>): Promise<T> {
  const res = await apiFetch<{ data: T }>(path, { query })
  return res.data
}
