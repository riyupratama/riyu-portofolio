<script setup>
import { computed, ref } from 'vue'
import { folders, scans } from './scans.js'

defineProps({ compact: Boolean })
const folder = ref('All files')
const rows = computed(() => folder.value === 'All files'
  ? scans : scans.filter(file => file.folder === folder.value))
const exporting = ref(false)
const error = ref('')

async function downloadReport() {
  const files = rows.value
  const scope = folder.value.replace(' ', '-').toLowerCase()
  exporting.value = true
  error.value = ''
  try {
    const { default: writeExcel } = await import('write-excel-file/browser')
    const header = ['File name', 'Pages', 'Full path', 'Size (KB)'].map(value => ({
      value, fontWeight: 'bold', textColor: '#ffffff', backgroundColor: '#006c58',
      height: 24, alignVertical: 'center',
    }))
    const data = files.map(({ name, pages, path, sizeKB }, i) =>
      [name, pages, path, sizeKB].map(value => ({
        value, backgroundColor: i % 2 ? '#edf6f0' : '#ffffff', height: 20, alignVertical: 'center',
      })))
    await writeExcel([header, ...data], {
      sheet: 'QC sample',
      columns: [24, 14, 44, 16].map(width => ({ width })),
      stickyRowsCount: 1,
      autoFilter: { from: { row: 1, column: 1 }, to: { row: data.length + 1, column: header.length } },
    }).toFile('sample-qc-' + scope + '.xlsx')
  } catch {
    error.value = 'The Excel file could not be created. Please try again.'
  } finally {
    exporting.value = false
  }
}
</script>

<template>
  <div class="work-demo metadata" :class="{ mini: compact }">
    <div v-if="compact" class="caption">
      <span>QC report</span><span class="ok">Excel · {{ scans.length }} files</span>
    </div>
    <template v-else>
      <span class="label">Python · Sample QC report</span>
      <p class="mt-2">Review the metadata from both folders or select one batch. The Excel download includes every file in the current view.</p>
      <div class="toolbar">
        <div class="choices" role="group" aria-label="Report folder">
          <button v-for="name in ['All files', ...folders]" :key="name"
            :aria-pressed="folder === name" @click="folder = name">{{ name }}</button>
        </div>
        <button class="action" :disabled="exporting" @click="downloadReport">
          {{ exporting ? 'Preparing…' : 'Download Excel' }}
          <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" stroke="currentColor"
            stroke-width="1.6" fill="none"><path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4"/></svg>
        </button>
      </div>
      <p v-if="error" role="alert">{{ error }}</p>
    </template>
    <div class="sheet">
      <table aria-label="Sample PDF metadata">
        <thead><tr><th>File name</th><th>Pages</th><th v-if="!compact" class="path">Full path</th><th>Size</th></tr></thead>
        <tbody :key="folder" class="changed">
          <tr v-for="file in compact ? rows.slice(0, 3) : rows" :key="file.path">
            <td>{{ file.name }}<small v-if="!compact">{{ file.path }}</small></td>
            <td>{{ file.pages }}</td>
            <td v-if="!compact" class="path">{{ file.path }}</td>
            <td>{{ file.sizeKB.toLocaleString('en-US') }} KB</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="compact" class="mt-2 text-xs">Preview · First 3 files</p>
    <p v-else class="note" role="status">{{ rows.length }} files · 4 columns · .xlsx</p>
  </div>
</template>

<style scoped>
.metadata :is(th, td):is(:nth-child(2), :last-child) { text-align: right; white-space: nowrap; }
.path { overflow-wrap: anywhere; }
small { display: none; }
@media (max-width: 680px) {
  .path { display: none; }
  small { display: block; font-weight: 500; font-size: .72rem; color: var(--muted); overflow-wrap: anywhere; }
  .metadata:not(.mini) td:first-child { font-weight: 700; }
}
</style>
