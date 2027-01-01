<script setup>
import { computed, ref } from 'vue'
import Arrow from './Arrow.vue'
import PreviewDialog from './PreviewDialog.vue'
import { asJson, columns, excelRow, transactions } from './transactions.js'
import csvCard from '@/assets/img/csv-to-excel-card.webp'
import csvFull from '@/assets/img/csv-to-excel.webp'
import jsonCard from '@/assets/img/json-to-excel-card.webp'
import jsonFull from '@/assets/img/json-to-excel.webp'

const examples = [
  {
    format: 'CSV', card: csvCard, full: csvFull, height: 1229,
    method: 'Split each line at the commas to separate the 11 values.',
  },
  {
    format: 'JSON', card: jsonCard, full: jsonFull, height: 1361,
    method: 'Map nested fields to columns. For example, pelanggan.lokasi.kota becomes Kota.',
  },
]

const preview = ref(null)
const selected = ref(examples[0])
const rowIndex = ref(0)
const row = computed(() => transactions[rowIndex.value])
const byRow = ref(false)
const zoomed = ref(false)

function openExample(example) {
  selected.value = example
  rowIndex.value = 0
  byRow.value = window.matchMedia('(max-width: 767px)').matches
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
        I split comma-separated values and flattened nested JSON into Excel tables.
        Each example uses the same five sample transactions, with one row per sale and 11 columns.
      </p>
    </div>

    <div class="examples grid gap-4 p-4 md:grid-cols-2 md:gap-6 md:p-6 lg:px-10 lg:py-8">
      <button v-for="example in examples" :key="example.format" class="example"
        aria-haspopup="dialog" @click="openExample(example)">
        <span class="block text-lg font-extrabold tracking-tight">{{ example.format }} to Excel</span>
        <span class="mb-4 mt-1 block text-sm text-[var(--muted)]">Preview · 3 of 11 fields</span>
        <img :src="example.card" width="880" height="481" loading="lazy" decoding="async" class="w-full"
          alt="Transaction TRX-0001 split into ID, customer name and city columns.">
        <span class="link mt-2">View all 5 transactions <Arrow /></span>
      </button>
    </div>
  </article>

  <PreviewDialog ref="preview" :class="{ 'image-dialog': !byRow }"
    :title="selected.format + ' to Excel'">
    <template #actions>
      <button class="link" @click="byRow = !byRow; zoomed = false">
        {{ byRow ? 'Full image' : 'By row' }}
      </button>
      <button v-if="!byRow" class="link" @click="zoomed = !zoomed">
        {{ zoomed ? 'Zoom out' : 'Zoom in' }}
      </button>
    </template>

    <div v-if="byRow" class="p-4 md:p-6">
      <label class="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
        Transaction {{ rowIndex + 1 }} of {{ transactions.length }}
        <select v-model="rowIndex" class="min-h-11 rounded-lg border bg-white px-3">
          <option v-for="(item, index) in transactions" :key="item[0]" :value="index">{{ item[0] }}</option>
        </select>
      </label>
      <p class="my-4 text-sm">{{ selected.method }}</p>
      <div class="grid gap-5 md:grid-cols-2">
        <div>
          <h4>Raw {{ selected.format }}</h4>
          <pre v-if="selected.format === 'JSON'">{{ JSON.stringify(asJson(row), null, 2) }}</pre>
          <pre v-else class="csv"><template v-for="(fields, line) in [columns, row]" :key="line"><span
            v-for="(field, i) in fields" :key="i"
          >{{ field }}{{ i < fields.length - 1 ? ',' : '' }}<wbr></span>{{ line === 0 ? '\n' : '' }}</template></pre>
        </div>
        <div>
          <h4>Excel output · {{ row[0] }}</h4>
          <table>
            <tbody>
              <tr v-for="(value, i) in excelRow(row)" :key="columns[i]">
                <th scope="row">{{ columns[i] }}</th>
                <td>{{ value }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <img v-else :src="selected.full" width="2160" :height="selected.height"
      :alt="'Five ' + selected.format + ' transactions matched to five Excel rows. Use By row to read each record.'"
      :class="zoomed ? 'max-w-none' : 'fit'" :tabindex="zoomed ? 0 : undefined">
  </PreviewDialog>
</template>

<style scoped>
h3 { font-size: clamp(1.45rem, 2.2vw, 2rem); }
.examples { background: linear-gradient(125deg, #e3f1e9, #cae6dd); }
.example {
  min-width: 0;
  text-align: left;
  background: white;
  padding: clamp(1rem, 2vw, 1.5rem) clamp(1rem, 2vw, 1.5rem) .5rem;
  border: 1px solid #c0d8cb;
  border-radius: .9rem;
  box-shadow: 0 5px 16px #2040310b;
}
.example:hover, .example:focus-visible { border-color: var(--green); }
.image-dialog { max-width: 82rem; }
.fit { width: 100%; max-height: calc(92dvh - 4rem); object-fit: contain; }
h4 { margin-bottom: .6rem; font-weight: 750; }
pre {
  background: #122e2b;
  color: #effbf5;
  padding: 1rem;
  border-radius: .75rem;
  font-size: .8rem;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.csv span { white-space: nowrap; }
.csv span:nth-child(-n+11) { color: #87e4c9; }
@media (max-width: 370px) {
  .image-dialog :deep(h3) { flex-basis: 100%; }
  .image-dialog :deep(.link:last-child) { margin-left: auto; }
}
table { width: 100%; font-size: .875rem; }
th, td { padding: .45rem .6rem; text-align: left; }
th { color: #00634e; }
tr:nth-child(odd) { background: #eff7f1; }
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .example { transition: transform 220ms ease, border-color 220ms; }
  .example:hover { transform: translateY(-3px); }
}
</style>
