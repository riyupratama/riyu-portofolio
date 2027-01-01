<script setup>
import { computed, ref } from 'vue'
defineProps({ compact: Boolean })

// Sample Python output paired with the expected page count from the register.
const records = [
  ['DOC-001.pdf', 'Batch A', 16, 16, 842],
  ['DOC-002.pdf', 'Batch A', 8, 12, 451],
  ['DOC-003.pdf', 'Batch A', 24, 24, 1250],
  ['scan4.pdf', 'Batch B', 18, 18, 837],
  ['DOC-005.pdf', 'Batch B', 12, 12, 567],
  ['DOC-006.pdf', 'Batch B', 0, 10, 0],
].map(([name, folder, pages, expected, size]) => ({
  name, pages, expected, size, path: 'D:/Scans/' + folder + '/' + name,
  issue: !size ? 'Empty file' : !/^DOC-\d{3}\.pdf$/.test(name) ? 'Check name'
    : pages !== expected ? 'Page count' : '',
}))

const issues = records.filter(row => row.issue)
const flagged = ref(false)
const rows = computed(() => flagged.value ? issues : records)

function downloadReport() {
  const table = [
    ['File name', 'Pages', 'Expected pages', 'Size (KB)', 'Full path', 'Status'],
    ...rows.value.map(r => [r.name, r.pages, r.expected, r.size, r.path, r.issue || 'OK']),
  ]
  const csv = table.map(row => row.map(cell => '"' + String(cell).replaceAll('"', '""') + '"').join(',')).join('\r\n')
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }))
  link.download = flagged.value ? 'sample-issues.csv' : 'sample-file-report.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
</script>

<template>
  <div class="work-demo" :class="{ mini: compact }">
    <div v-if="compact" class="caption">
      <span>PDF inventory</span><span class="text-[#904915]">{{ issues.length }} to review</span>
    </div>
    <template v-else>
      <span class="label">Python · Sample file report</span>
      <p class="mt-2">Check for empty files, names outside the DOC-001.pdf pattern and page counts that differ from the register.</p>
      <div class="toolbar">
        <div class="choices" role="group" aria-label="Filter report">
          <button :aria-pressed="!flagged" @click="flagged = false">All ({{ records.length }})</button>
          <button :aria-pressed="flagged" @click="flagged = true">Review ({{ issues.length }})</button>
        </div>
        <button class="link" @click="downloadReport">Download CSV ↓</button>
      </div>
    </template>
    <ul :key="String(flagged)" class="changed">
      <li v-for="file in compact ? issues : rows" :key="file.path">
        <svg aria-hidden="true" fill="none" width="22" height="26" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 28">
          <path d="M3 2h11l7 7v17H3z M14 2v7h7 M7 14h10M7 19h7"/>
        </svg>
        <div><strong>{{ file.name }}</strong><small v-if="!compact">{{ file.path }}</small></div>
        <span class="meta">{{ file.pages }}<template v-if="!compact"> / {{ file.expected }}</template> pp.
          <small v-if="!compact">{{ file.size }} KB</small>
        </span>
        <span :class="file.issue ? 'flag' : 'ok'">{{ file.issue || 'OK' }}</span>
      </li>
    </ul>
    <p v-if="!compact" class="note">Page counts show actual / expected. Download the displayed rows to review them in Excel.</p>
  </div>
</template>

<style scoped>
li { display: grid; grid-template-columns: auto 1fr 6rem 7rem; align-items: center; gap: .85rem; padding-block: .75rem; border-top: 1px solid var(--line); }
svg { color: var(--green); }
small { display: block; color: var(--muted); overflow-wrap: anywhere; }
.flag, .ok { text-align: center; padding: .2rem .4rem; font-weight: 720; border-radius: .42rem; font-size: .8rem; }
.ok { background: #e4f4ea; }
.mini li { grid-template-columns: auto 1fr auto 6rem; gap: .5rem; font-size: .79rem; }
@media (max-width: 620px), (min-width: 768px) and (max-width: 930px) {
  li { grid-template-columns: 1fr auto; gap: .3rem .5rem; }
  svg { display: none; }
  .flag, .ok { grid-area: 1/2; font-size: .75rem; }
  .meta { grid-column: 1/-1; font-size: .8rem; }
  .meta small { display: inline; margin-left: .75rem; font-size: inherit; }
  .mini li { grid-template-columns: 1fr auto 5.5rem; font-size: .72rem; }
  .mini .meta { grid-column: auto; }
  .mini .flag, .mini .ok { grid-area: auto; font-size: .7rem; }
}
@media (max-width: 360px) { .mini li { grid-template-columns: 1fr auto; } .mini .meta { display: none; } }
</style>
