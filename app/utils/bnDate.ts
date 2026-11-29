const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
const BN = '০১২৩৪৫৬৭৮৯'
const bn = (s: string | number) => String(s).replace(/\d/g, (d) => BN[Number(d)] ?? d)

/** "2026-11-29" → "২৯ নভেম্বর, ২০২৬"। Date object ব্যবহার হয় না, তাই timezone-এ দিন বদলায় না। */
export function bnDate(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/)
  const month = m ? MONTHS[Number(m[2]) - 1] : undefined
  return m && month ? `${bn(Number(m[3]))} ${month}, ${bn(m[1]!)}` : iso
}
