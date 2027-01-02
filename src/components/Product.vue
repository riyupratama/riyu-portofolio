<script setup>
const services = [
  {
    title: 'Data entry & analysis',
    desc: 'I organize records, remove duplicates and turn raw data into Excel reports.',
    path: 'M3 3h18v18H3z M3 9h18 M3 15h18 M10 3v18',
  },
  {
    title: 'Front-end development',
    desc: 'I build responsive interfaces for mobile and desktop using Vue.js and Tailwind CSS.',
    path: 'M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18',
  },
  {
    title: 'Back-end development',
    desc: 'I use Laravel to connect web applications to databases and manage how data moves between them.',
    path: 'M3 3h18v7H3z M3 14h18v7H3z M6 6.5h3 M6 17.5h3',
  },
]
</script>

<template>
  <section id="product" class="section">
    <h2>Services</h2>
    <div class="grid gap-8 md:grid-cols-3 lg:gap-14">
      <article class="reveal" v-for="(service, i) in services" :key="service.title" :style="{ '--i': i }">
        <svg aria-hidden="true" class="size-7 text-primary" fill="none" viewBox="0 0 24 24"
          stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor">
          <path :d="service.path" pathLength="1" />
        </svg>
        <h3 class="mb-3 mt-4 text-xl">{{ service.title }}</h3>
        <p>{{ service.desc }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
@media (min-width: 768px) {
  article { --delay: calc(var(--i) * 120ms); }
}
@media (prefers-reduced-motion: no-preference) {
  .in-view path {
    stroke-dasharray: 1;
    animation: trace 1050ms var(--delay, 0ms) ease-out backwards;
  }
  @keyframes trace { from { stroke-dashoffset: 1; } }
}
</style>
