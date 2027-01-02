<script setup>
import { computed, ref } from 'vue'
import { countPages, folders, scans } from './scans.js'

defineProps({ compact: Boolean })
const folder = ref('All files')
const rows = computed(() => folder.value === 'All files'
  ? scans : scans.filter(file => file.folder === folder.value))
</script>

<template>
  <div class="work-demo metadata" :class="{ mini: compact }">
    <div v-if="compact" class="caption">
      <span>QC report</span><span class="ok">Excel · {{ scans.length }} files</span>
    </div>
    <template v-else>
      <span class="label">Python · Sample QC report</span>
      <p class="mt-2">Review the metadata from both folders or select one batch.</p>
      <div class="toolbar">
        <div class="choices" role="group" aria-label="Report folder">
          <button v-for="name in ['All files', ...folders]" :key="name"
            :aria-pressed="folder === name" @click="folder = name">{{ name }}</button>
        </div>
        <span class="text-sm font-bold" role="status">{{ rows.length }} files · {{ countPages(rows) }} pages</span>
      </div>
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
