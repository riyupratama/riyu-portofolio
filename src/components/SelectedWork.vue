<script setup>
import { ref } from 'vue'
import Arrow from './Arrow.vue'
import DataTransformation from './DataTransformation.vue'
import WorkSample from './WorkSample.vue'
import PreviewDialog from './PreviewDialog.vue'
import WorkDetails from './WorkDetails.vue'

const work = [
  {
    title: 'Cleaning a customer list',
    category: 'Data cleanup',
    description: 'I moved a customer list from Word to Excel, standardized names and dates, and removed duplicate entries.',
    example: 'cleanup',
    action: 'View sample',
  },
  {
    title: 'Vehicle sales by brand',
    category: 'Data analysis',
    description: 'I used an Excel PivotTable to compare sales and profit across six vehicle brands.',
    example: 'sales',
    action: 'Explore PivotTable',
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
      <DataTransformation />
      <article v-for="(project, index) in work" :key="project.title"
        class="reveal panel relative grid grid-rows-[1fr_auto] overflow-hidden">
        <div class="flex flex-col items-start p-6 lg:p-10">
          <span class="label">0{{ index + 2 }} &nbsp; / &nbsp; Excel · {{ project.category }}</span>
          <h3 class="mb-3 mt-4">{{ project.title }}</h3>
          <p class="mb-4">{{ project.description }}</p>
          <button class="link mt-auto after:absolute after:inset-0 after:z-10"
            :aria-label="project.action + ' · ' + project.title" @click="showProject(project)">
            {{ project.action }} <Arrow />
          </button>
        </div>

        <WorkSample :example="project.example" />
      </article>
    </div>

    <PreviewDialog ref="preview" :title="selected.title">
      <WorkDetails :example="selected.example" />
    </PreviewDialog>
  </section>
</template>

<style scoped>
article:focus-within, article:hover { border-color: #74ac9c; }
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  article { transition: translate 240ms ease, border-color 240ms; }
  article:hover { translate: 0 -4px; }
}
</style>
