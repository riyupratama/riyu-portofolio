<script setup>
import { ref } from 'vue'
import Arrow from './Arrow.vue'
import PreviewDialog from './PreviewDialog.vue'
import cleanup from '@/assets/img/project-1-full.webp'
import parsing from '@/assets/img/project-2-full.webp'
import pivot from '@/assets/img/project-3-full.webp'

const work = [
  {
    title: 'One column, eight fields',
    category: 'Data structuring',
    description: 'I split vehicle sales records into eight Excel columns so I could filter by brand, compare prices and track sales by date.',
    image: parsing,
    alt: 'Comma-separated sales records split into date, brand, model, type, color, year, mileage and price.',
  },
  {
    title: 'Cleaning a customer list',
    category: 'Data cleanup',
    description: 'I moved a customer list from Word to Excel, standardized names and dates, and removed duplicate entries.',
    image: cleanup,
    alt: 'A Word table with duplicate records and the cleaned customer list in Excel.',
  },
  {
    title: 'Sales summaries with PivotTables',
    category: 'Data analysis',
    description: 'I grouped vehicle sales by brand and color in Excel to compare revenue and count sales without scanning each row.',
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
        class="reveal panel relative grid overflow-hidden" :class="{ featured: index === 0 }">
        <div class="flex flex-col items-start p-6 lg:p-10">
          <span class="label">0{{ index + 1 }} &nbsp; / &nbsp; Excel · {{ project.category }}</span>
          <h3 class="mb-3 mt-4">{{ project.title }}</h3>
          <p class="mb-4">{{ project.description }}</p>
          <button class="link mt-auto after:absolute after:inset-0 after:z-10"
            :aria-label="'View before and after for ' + project.title" @click="showProject(project)">
            View before &amp; after <Arrow />
          </button>
        </div>

        <figure v-if="index === 0" class="sample" aria-label="Excerpt from the vehicle sales project">
          <div class="raw">
            <div>2026-01-02,Toyota,RAV4,SUV,Silver,2023,12500,27000</div>
            <div>2026-01-05,Honda,Civic,Sedan,Black,2021,35000,18500</div>
          </div>
          <Arrow down class="mx-auto my-3 size-5 text-primary" />
          <table aria-label="Four of the eight fields after splitting the data">
            <thead><tr><th>Date sold</th><th>Brand</th><th>Model</th><th>Sale price</th></tr></thead>
            <tbody>
              <tr><td>02 Jan 2026</td><td>Toyota</td><td>RAV4</td><td>$27,000</td></tr>
              <tr><td>05 Jan 2026</td><td>Honda</td><td>Civic</td><td>$18,500</td></tr>
            </tbody>
          </table>
        </figure>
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
.sample {
  background: linear-gradient(130deg, #e1f2e9, #b7ddd1);
  padding: 6%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  container-type: inline-size;
}
.raw, table {
  font: 500 clamp(.72rem, 3.2cqw, .9rem)/1.55 ui-monospace, 'Liberation Mono', monospace;
  border-radius: .65rem;
  overflow: hidden;
  background: white;
  box-shadow: 0 6px 20px #2040310c;
}
.raw { padding: 3% 4%; color: var(--muted); font-size: min(3cqw, .875rem); }
table { border-collapse: separate; border-spacing: 0; }
th, td { padding: 2% 3%; text-align: left; }
th { background: #075b4c; color: white; font: 650 1em Manrope, sans-serif; }
td { border-top: 1px solid #e5ede9; }
tr > :last-child { text-align: right; }
@media (min-width: 768px) {
  .featured { grid-template-columns: 46% 54%; }
  .featured > div { justify-content: center; }
  .featured button { margin-top: 0; }
}
</style>
