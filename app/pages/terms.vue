<script setup lang="ts">
import { site } from '~/data/site'

// TODO: খসড়া। দান ফেরত, তহবিল বদল ইত্যাদি বিষয়ে সংগঠনের সিদ্ধান্ত অনুযায়ী যাচাই করে প্রকাশ করুন।
usePageSeo({ title: 'ব্যবহারের শর্ত', description: 'ঐক্যের ওয়েবসাইট ব্যবহার ও দান-সংক্রান্ত শর্ত।' })
</script>

<template>
  <div>
    <PageHero title="ব্যবহারের শর্ত" :crumbs="[{ label: 'হোম', to: '/' }, { label: 'ব্যবহারের শর্ত' }]" />
    <section class="section">
      <div class="container-page">
        <div class="prose-oikko mx-auto max-w-3xl">
          <h2>ওয়েবসাইটের তথ্য</h2>
          <p>এই সাইটে ঐক্যের কাজ ও যোগাযোগের তথ্য দেওয়া হয়। কোনো ভুল চোখে পড়লে আমাদের জানান।</p>
          <h2>দান</h2>
          <ul>
            <li>দান স্বেচ্ছায় দেওয়া হয়।</li>
            <li>শুধু <NuxtLink to="/donate">দান করুন</NuxtLink> পেজে দেওয়া নম্বর ও অ্যাকাউন্টে টাকা পাঠান।</li>
            <li>ভুল করে টাকা পাঠালে বা দান নিয়ে প্রশ্ন থাকলে দ্রুত আমাদের সাথে যোগাযোগ করুন।</li>
          </ul>
          <h2>ছবি ও লেখা</h2>
          <p>এই সাইটের ছবি, লেখা ও লোগো অন্য কোথাও ব্যবহার করতে চাইলে আগে অনুমতি নিন।</p>
          <h2>যোগাযোগ</h2>
          <p><a :href="`mailto:${site.email}`">{{ site.email }}</a></p>
        </div>
      </div>
    </section>
  </div>
</template>
