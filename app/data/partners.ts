import { reactive } from 'vue'

// "আমাদের উদ্যোগ ও সহযোগী": লোগো public/img/partners/-এ রেখে এখানে যোগ করুন।
// তালিকা ফাঁকা থাকলে হোমে অংশটি দেখায় না।
export interface Partner {
  name: string
  logo: string
  url?: string
}

export const partners: Partner[] = reactive([])
