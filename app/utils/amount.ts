const BN = '০১২৩৪৫৬৭৮৯'

/** "৫০০", "1,500", " ২ ০০০ " থেকে পূর্ণ টাকার অঙ্ক। সঠিক না হলে null। */
export function parseAmount(input: string): number | null {
  const s = input.replace(/[০-৯]/g, (d) => String(BN.indexOf(d))).replace(/[,\s৳]/g, '')
  if (!/^\d{1,9}$/.test(s)) return null
  const n = Number(s)
  return n > 0 ? n : null
}

/** ইমেইল, অথবা ১০–১৫ অঙ্কের ফোন নম্বর (বাংলা বা ইংরেজি অঙ্ক) */
export function isContact(input: string): boolean {
  const s = input.trim()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) || /^\+?[\d০-৯]{10,15}$/.test(s.replace(/[\s-]/g, ''))
}
