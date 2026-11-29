// সংগঠনের মূল তথ্য: এক জায়গায় রাখা হয়েছে, যাতে বদলাতে হলে শুধু এখানেই বদলাতে হয়।

export interface NavItem {
  label: string
  to: string
}

export const site = {
  name: 'ঐক্য',
  nameEn: 'Oikko',
  tagline: '২০১৫ থেকে মানবতার পাশে',
  description:
    'ঐক্য একটি অলাভজনক স্বেচ্ছাসেবী সংগঠন। ২০১৫ সাল থেকে আমরা সারা বাংলাদেশে সুবিধাবঞ্চিত মানুষের পাশে আছি।',
  url: 'https://oikko-awo.com', // TODO: ডোমেইন চূড়ান্ত হলে নিশ্চিত করুন
  domain: 'oikko-awo.com',
  foundedYear: 2015,
  // সরকারি নিবন্ধন নম্বর (থাকলে লিখুন, যেমন: 'সমাজসেবা অধিদপ্তর নিবন্ধন নং ...')। খালি থাকলে কোথাও দেখানো হয় না।
  registration: '' as string,
  address: 'তেঁতুলিয়া, পঞ্চগড়, বাংলাদেশ',
  email: 'oikko.awo@gmail.com',
  phoneDisplay: '০১৭৩৮-৭৩৩৭৪৫',
  phoneHref: '+8801738733745',
  facebookPage: 'https://www.facebook.com/oikko.awo',
  // Google Maps: আপনার দেওয়া লিংক থেকে স্থান "Oikko (A Welfare Organization)" (২৬.৪৯৯০৪৪৮, ৮৮.৪৫৮৩৩৩৪)
  mapsLink: 'https://maps.app.goo.gl/CsD2N77kZBs8Wsvy9',
  mapsEmbed: 'https://maps.google.com/maps?q=26.4990448,88.4583334&hl=bn&z=16&output=embed',
  facebookGroup: 'https://www.facebook.com/groups/oikko.awo/',
  logo: '/logo.png', // TODO: public/logo.png ফাইলটি বসান
  // ডিফল্ট শেয়ার-ছবি। TODO: চাইলে ১২০০×৬৩০ আকারের আলাদা ছবি public/og-default.png বানিয়ে এখানে বদলান
  ogImage: '/logo.png',
  // TODO: Formspree-তে ফর্ম বানিয়ে আপনার ID বসান (README দেখুন)। [YOUR_ID] থাকলে ফর্ম পাঠাবে না।
  formspreeEndpoint: 'https://formspree.io/f/[YOUR_ID]',
  stats: {
    people: 3000,
    members: 100,
  },
} as const

/** header-এর মেনু: বড় পর্দায় এক সারিতে, ছোট পর্দায় নিচে নামা তালিকায় */
export const navItems: NavItem[] = [
  { label: 'হোম', to: '/' },
  { label: 'আমাদের সম্পর্কে', to: '/about' },
  { label: 'কার্যক্রম', to: '/projects' },
  { label: 'তহবিল', to: '/funds' },
  { label: 'যুক্ত হোন', to: '/join' },
  { label: 'গ্যালারি', to: '/gallery' },
  { label: 'ব্লগ', to: '/blog' },
  { label: 'টিম', to: '/team' },
  { label: 'যোগাযোগ', to: '/contact' },
]

export const footerColumns: { title: string; items: NavItem[] }[] = [
  {
    title: 'মেনু',
    items: [
      { label: 'আমাদের সম্পর্কে', to: '/about' },
      { label: 'কার্যক্রমসমূহ', to: '/projects' },
      { label: 'তহবিলসমূহ', to: '/funds' },
      { label: 'ব্লগ', to: '/blog' },
      { label: 'গ্যালারি', to: '/gallery' },
    ],
  },
  {
    title: 'যুক্ত হোন',
    items: [
      { label: 'নিয়মিত দাতা', to: '/join?type=regular-donor' },
      { label: 'দাতা সদস্য', to: '/join?type=donor-member' },
      { label: 'স্বেচ্ছাসেবী', to: '/join?type=volunteer' },
      { label: 'প্রচার সহযোগী', to: '/join?type=promoter' },
    ],
  },
  {
    title: 'অন্যান্য',
    items: [
      { label: 'যোগাযোগ', to: '/contact' },
      { label: 'আমাদের টিম', to: '/team' },
      { label: 'ব্যবহারের শর্ত', to: '/terms' },
      { label: 'গোপনীয়তা নীতি', to: '/privacy' },
    ],
  },
]
