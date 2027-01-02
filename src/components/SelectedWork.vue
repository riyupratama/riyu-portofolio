<script setup>
import { ref, shallowRef } from 'vue'
import Arrow from './Arrow.vue'
import DataTransformation from './DataTransformation.vue'
import PreviewDialog from './PreviewDialog.vue'
import DataCleaning from './projects/DataCleaning.vue'
import FileAutomation from './projects/FileAutomation.vue'
import PageCounter from './projects/PageCounter.vue'
import FileMetadata from './projects/FileMetadata.vue'
import TeamDashboard from './projects/TeamDashboard.vue'
import './projects/demos.css'

const work = [
  {
    title: 'Data cleaning',
    tools: 'Excel',
    description: 'I removed duplicate records and standardized names and dates so the team could sort and filter the data reliably.',
    demo: DataCleaning,
    action: 'Compare before and after',
  },
  {
    title: 'Bulk file automation',
    tools: 'Excel · PowerShell',
    description: 'I used Excel formulas to generate PowerShell commands for renaming, moving or deleting files in batches.',
    demo: FileAutomation,
    action: 'Simulate a batch',
  },
  {
    title: 'Page counter',
    tools: 'Python',
    description: 'My team used to count scanned pages by hand. I wrote a Python script that totals the pages in a folder and shows the result in the terminal.',
    demo: PageCounter,
    action: 'Try the page counter',
  },
  {
    title: 'File metadata extractor',
    tools: 'Python · Excel',
    description: 'I built a separate Python tool for the quality control team. It exports file names, page counts, paths and file sizes to Excel for review.',
    demo: FileMetadata,
    action: 'Explore the QC report',
  },
  {
    wide: true,
    title: 'Team performance dashboard',
    tools: 'Looker Studio',
    description: 'I built a dashboard to track daily digitization targets, identify delays and plan the team’s next steps.',
    demo: TeamDashboard,
    action: 'Explore the dashboard',
  },
]

const preview = ref(null)
const selected = shallowRef(work[0])
function showProject(project) {
  selected.value = project
  preview.value.open()
}
</script>

<template>
  <section id="work" aria-labelledby="work-title" class="section">
    <h2 id="work-title" class="mb-3">Professional projects</h2>
    <p class="mb-6">Each demo uses sample data to keep client information private.</p>
    <div class="grid gap-5 md:grid-cols-2">
      <DataTransformation />
      <article v-for="project in work" :key="project.title" :class="{ wide: project.wide }"
        class="project reveal panel relative grid min-w-0 grid-rows-[1fr_auto] overflow-hidden">
        <div class="flex flex-col items-start px-6 pb-4 pt-6 lg:px-9 lg:pt-8">
          <span class="label">{{ project.tools }}</span>
          <h3 class="mb-3 mt-3">{{ project.title }}</h3>
          <p class="mb-3">{{ project.description }}</p>
          <button class="link mt-auto after:absolute after:inset-0 after:z-10" aria-haspopup="dialog"
            @click="showProject(project)">
            {{ project.action }} <Arrow />
          </button>
        </div>
        <div class="project-art" aria-hidden="true">
          <component :is="project.demo" compact />
        </div>
      </article>
    </div>

    <PreviewDialog ref="preview" :title="selected.title">
      <component :is="selected.demo" />
    </PreviewDialog>
  </section>
</template>

<style scoped>
.project-art {
  background: linear-gradient(125deg, #e3f1e9, #cae6dd);
  padding: clamp(1rem, 2.4vw, 2rem);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  min-height: 15.5rem;
}
@supports (grid-template-rows: subgrid) {
  .project:not(.wide) { grid-row: span 2; grid-template-rows: subgrid; row-gap: 0; }
}
@media (min-width: 768px) {
  .project:nth-of-type(odd):not(.wide) { --delay: 120ms; }
  .project.wide { grid-column: 1 / -1; grid-template-columns: 1fr 1fr; grid-template-rows: auto; }
  .wide > div:first-child { justify-content: center; padding-block: 2rem; }
  .wide .link { margin-top: 0; }
}
.project:focus-within, .project:hover { border-color: #74ac9c; }
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .project { transition: translate 240ms ease, border-color 240ms; }
  .project:hover { translate: 0 -4px; }
}
</style>
