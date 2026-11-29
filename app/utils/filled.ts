/**
 * যে তথ্য এখনো বসানো হয়নি, সেগুলো ডাটা ফাইলে "[ ... ]" দিয়ে শুরু।
 * পেজে এমন লেখা কখনো দেখানো হয় না: কার্ড বা সেকশন নিজে থেকেই লুকিয়ে থাকে।
 */
export const isFilled = (value?: string | null): value is string => !!value && !value.trim().startsWith('[')
