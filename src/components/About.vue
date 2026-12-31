<script setup>
import Arrow from './Arrow.vue'

defineEmits(['open-cv'])
</script>

<template>
  <section id="about" class="section grid md:grid-cols-[1fr_2fr]">
    <h2>About me</h2>
    <div class="reveal max-w-[44rem] space-y-4 md:text-lg">
      <p>
        I’m Riyu Rahmat Pratama, a Project Leader and Data Analyst at
        <a href="https://primadoc.id/" target="_blank" rel="noopener noreferrer"
          class="font-bold text-primary underline underline-offset-4">PrimaDoc</a>,
        a division of PT Karya Prima Putera Perkasa. I coordinate field teams, track progress
        and check client data for gaps.
      </p>
      <p>
        I started out digitizing paper archives. Today I reconcile records in Excel,
        automate file handling with Python and PowerShell, and build web applications with Vue.js and Laravel.
      </p>
      <div class="flex gap-6">
        <button class="link" @click="$emit('open-cv')">View CV <Arrow /></button>
        <a class="link" href="#contact">Contact me <Arrow down /></a>
      </div>
    </div>
  </section>
</template>
