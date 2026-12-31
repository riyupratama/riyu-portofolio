<script setup>
import { ref } from 'vue'

const groups = {
  Analysis: ['Excel', 'SQL', 'Power Query', 'Pandas', 'MySQL'],
  Visualization: ['Power BI', 'Looker Studio', 'Google Sheets', 'Excel'],
  Automation: ['Python', 'PowerShell', 'Prompt Engineering'],
  Development: ['Vue.js', 'Laravel', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Git', 'GitHub'],
  Operations: ['Project Management', 'Document Control'],
}
const selected = ref('All')
const allSkills = [...new Set(Object.values(groups).flat())]
</script>

<template>
  <section id="skills" class="section">
    <h2>Skills &amp; tools</h2>
    <div class="flex flex-wrap gap-x-5 gap-y-1 md:gap-x-8" role="group" aria-label="Filter skills">
      <button v-for="name in ['All', ...Object.keys(groups)]" :key="name"
        class="min-h-11 border-b-2 border-transparent text-sm font-bold text-[var(--muted)] hover:text-primary"
        :aria-pressed="name === selected" @click="selected = name">
        {{ name }}
      </button>
    </div>
    <ul :key="selected" class="enter mt-6 flex flex-wrap gap-2" aria-live="polite">
      <li v-for="skill in groups[selected] || allSkills" :key="skill"
        class="rounded-lg border border-[var(--line)] bg-white px-4 py-2 text-sm">{{ skill }}</li>
    </ul>
  </section>
</template>

<style scoped>
button[aria-pressed="true"] { color: var(--green); border-color: currentColor; }
</style>
