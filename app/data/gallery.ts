import { reactive } from 'vue'
import type { ProjectCategory } from './categories'

// TODO: আসল ছবি public/img/gallery/-তে রেখে src: '/img/gallery/নাম.jpg' দিন এবং alt ও caption বদলান।
// src না থাকলে রঙিন placeholder দেখায়। caption ফাঁকা থাকলে কিছু দেখায় না। width/height দিলে masonry grid-এ লাফ (layout shift) হয় না।

export interface GalleryItem {
  id: string
  category: ProjectCategory
  alt: string
  caption: string
  src?: string
  width: number
  height: number
}

// placeholder-এর আকার বিভিন্ন রাখা হয়েছে, যাতে masonry layout পরীক্ষা করা যায়
/** API-র gallery item থেকে Lightbox/GalleryGrid-এর item (ছবি না থাকলে src বাদ, placeholder দেখায়) */
export const toLightboxItem = (g: GalleryItem) => ({
  src: g.src || undefined,
  alt: g.alt,
  caption: g.caption,
  width: g.width,
  height: g.height,
  category: g.category,
})

// নিচের তালিকা আর ব্যবহার হয় না: gallery পেজ ও হোম এখন API (/v1/gallery) থেকে ছবি আনে।
export const gallery: GalleryItem[] = reactive([
  { id: 'g1', category: 'food', alt: 'খাদ্য কার্যক্রম', caption: '', width: 1200, height: 800 },
  { id: 'g2', category: 'education', alt: 'শিক্ষা কার্যক্রম', caption: '', width: 800, height: 1000 },
  { id: 'g3', category: 'clothing', alt: 'বস্ত্র কার্যক্রম', caption: '', width: 1200, height: 900 },
  { id: 'g4', category: 'disaster', alt: 'দুর্যোগ সহায়তা কার্যক্রম', caption: '', width: 1000, height: 1200 },
  { id: 'g5', category: 'environment', alt: 'পরিবেশ কার্যক্রম', caption: '', width: 1200, height: 800 },
  { id: 'g6', category: 'selfreliance', alt: 'স্বাবলম্বন কার্যক্রম', caption: '', width: 900, height: 900 },
  { id: 'g7', category: 'food', alt: 'খাদ্য কার্যক্রম', caption: '', width: 800, height: 1100 },
  { id: 'g8', category: 'education', alt: 'শিক্ষা কার্যক্রম', caption: '', width: 1200, height: 800 },
  { id: 'g9', category: 'clothing', alt: 'বস্ত্র কার্যক্রম', caption: '', width: 1000, height: 1000 },
  { id: 'g10', category: 'environment', alt: 'পরিবেশ কার্যক্রম', caption: '', width: 800, height: 1000 },
  { id: 'g11', category: 'disaster', alt: 'দুর্যোগ সহায়তা কার্যক্রম', caption: '', width: 1200, height: 800 },
  { id: 'g12', category: 'selfreliance', alt: 'স্বাবলম্বন কার্যক্রম', caption: '', width: 1100, height: 800 },
])
