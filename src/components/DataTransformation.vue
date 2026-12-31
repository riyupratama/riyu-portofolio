<script setup>
import { ref } from 'vue'
import PreviewDialog from './PreviewDialog.vue'
import csvCard from '@/assets/img/csv-to-excel-card.webp'
import csvFull from '@/assets/img/csv-to-excel.webp'
import jsonCard from '@/assets/img/json-to-excel-card.webp'
import jsonFull from '@/assets/img/json-to-excel.webp'

const examples = [
  {
    title: 'CSV to Excel',
    alt: 'Comma-separated transactions split into 11 columns with formatted dates, rupiah prices and discounts.',
    card: csvCard, full: csvFull, width: 1752, height: 897,
  },
  {
    title: 'JSON to Excel',
    alt: 'Nested customer, product and payment fields flattened into one Excel row per transaction.',
    card: jsonCard, full: jsonFull, width: 1615, height: 974,
  },
]

const preview = ref(null)
const selected = ref(examples[0])
const zoomed = ref(false)

function openExample(example) {
  selected.value = example
  zoomed.value = false
  preview.value.open()
}
</script>

<template>
  <article class="reveal panel col-span-full overflow-hidden">
    <div class="grid items-center gap-3 p-6 md:grid-cols-[minmax(max-content,2fr)_3fr] md:gap-8 lg:px-10 lg:py-8">
      <div>
        <span class="label">01 &nbsp; / &nbsp; Excel · CSV &amp; JSON</span>
        <h3 class="mt-3">Data transformation</h3>
      </div>
      <p>
        I split CSV records and flattened nested JSON into 11 Excel columns.
        With one row per transaction, I can filter sales by city, product or payment method.
      </p>
    </div>

    <div class="examples grid gap-4 p-4 md:grid-cols-[54fr_46fr] md:gap-6 md:p-6 lg:px-10 lg:py-8">
      <button v-for="example in examples" :key="example.title" class="example"
        :aria-label="'Enlarge ' + example.title" aria-haspopup="dialog" @click="openExample(example)">
        <img :src="example.card" :alt="example.alt" :width="example.width" :height="example.height"
          loading="lazy" decoding="async" fetchpriority="low" class="w-full">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6" />
        </svg>
      </button>
    </div>
  </article>

  <PreviewDialog ref="preview" class="image-dialog" :title="selected.title">
    <template #actions>
      <button class="link" @click="zoomed = !zoomed">{{ zoomed ? 'Zoom out' : 'Zoom in' }}</button>
    </template>
    <img :src="selected.full" :alt="selected.alt" :width="selected.width" :height="selected.height"
      :class="zoomed ? 'max-w-none' : 'fit'" :tabindex="zoomed ? 0 : undefined">
  </PreviewDialog>
</template>

<style scoped>
h3 { font-size: clamp(1.45rem, 2.2vw, 2rem); }
.examples { background: linear-gradient(125deg, #e3f1e9, #cae6dd); }
.example {
  position: relative;
  background: var(--paper);
  border: 1px solid #c0d8cb;
  border-radius: .75rem;
  overflow: hidden;
  cursor: zoom-in;
  box-shadow: 0 5px 16px #2040310b;
}
.example svg { position: absolute; top: 4%; right: 2.5%; width: 4.5%; color: var(--green); }
.example:hover, .example:focus-visible { border-color: var(--green); }
.image-dialog { max-width: 82rem; background: var(--paper); }
.fit { width: 100%; max-height: calc(92dvh - 4rem); object-fit: contain; }
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .example { transition: transform 220ms ease, border-color 220ms; }
  .example:hover { transform: translateY(-3px); }
}
</style>
