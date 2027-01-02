<script setup>
import Arrow from './Arrow.vue'
</script>

<template>
  <section id="contact" class="reveal flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#103f35] p-7 text-white md:p-14">
    <div>
      <h2 class="mb-3">Have a project in mind?</h2>
      <p class="text-[#d2e9e1]">Let’s talk about your data or web project.</p>
    </div>
    <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
      <a href="mailto:riyurahmatpratama@gmail.com" class="action">
        Email me <Arrow />
      </a>
      <a href="https://www.linkedin.com/in/riyu-r-pratama/" target="_blank" rel="noopener noreferrer"
        class="link">LinkedIn <Arrow /></a>
    </div>
  </section>
</template>

<style scoped>
h2::after { content: none; }
.action { color: var(--green); background: white; }
.action:hover { background: #d2e9e1; }
.link { color: white; }
</style>
