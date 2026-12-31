<script setup>
import { ref } from 'vue'
import Arrow from './Arrow.vue'
import WorkSample from './WorkSample.vue'
import PreviewDialog from './PreviewDialog.vue'
import cleanup from '@/assets/img/project-1-full.webp'
import parsing from '@/assets/img/project-2-full.webp'
import pivot from '@/assets/img/project-3-full.webp'

const work = [
  {
    title: 'One column, eight fields',
    category: 'Data structuring',
    description: 'I split vehicle sales records into eight Excel columns so I could filter by brand, compare prices and track sales by date.',
    example: 'split',
    image: parsing,
    alt: 'Comma-separated sales records split into date, brand, model, type, color, year, mileage and price.',
  },
  {
    title: 'Cleaning a customer list',
    category: 'Data cleanup',
    description: 'I moved a customer list from Word to Excel, standardized names and dates, and removed duplicate entries.',
    example: 'cleanup',
    image: cleanup,
    alt: 'A Word table with duplicate records and the cleaned customer list in Excel.',
  },
  {
    title: 'Sales summaries with PivotTables',
    category: 'Data analysis',
    description: 'I grouped vehicle sales by brand and color in Excel to compare revenue and count sales without scanning each row.',
    example: 'sales',
    image: pivot,
    alt: 'Excel PivotTables summarizing sales by vehicle brand and color.',
  },
]

const preview = ref(null)
const selected = ref(work[0])
function showProject(project) {
  selected.value = project
  preview.value.open()
}
</script>

<template>
  <section id="work" aria-labelledby="work-title" class="section">
    <h2 id="work-title">Selected work</h2>
    <div class="grid gap-5 md:grid-cols-2">
      <article v-for="(project, index) in work" :key="project.title"
        class="reveal panel relative grid grid-rows-[1fr_auto] overflow-hidden" :class="{ featured: index === 0 }">
        <div class="flex flex-col items-start p-6 lg:p-10">
          <span class="label">0{{ index + 1 }} &nbsp; / &nbsp; Excel · {{ project.category }}</span>
          <h3 class="mb-3 mt-4">{{ project.title }}</h3>
          <p class="mb-4">{{ project.description }}</p>
          <button class="link mt-auto after:absolute after:inset-0 after:z-10"
            :aria-label="'View before and after for ' + project.title" @click="showProject(project)">
            View before &amp; after <Arrow />
          </button>
        </div>

        <WorkSample :example="project.example" />
      </article>
    </div>

    <PreviewDialog ref="preview" :title="selected.title">
      <p class="mx-auto max-w-2xl px-6 py-4">{{ selected.description }}</p>
      <img :src="selected.image" :alt="selected.alt" width="720" height="1280" decoding="async" class="mx-auto">
    </PreviewDialog>
  </section>
</template>

<style scoped>
.featured { grid-column: 1 / -1; }
.featured h3 { font-size: clamp(1.45rem, 2.2vw, 2rem); }
article:focus-within, article:hover { border-color: #74ac9c; }
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  article { transition: translate 240ms ease, border-color 240ms; }
  article:hover { translate: 0 -4px; }
}
@media (min-width: 768px) {
  .featured { grid-template-columns: 46% 54%; grid-template-rows: auto; }
  .featured > div { justify-content: center; }
  .featured button { margin-top: 0; }
}
</style>
