<script setup>
import { computed, ref } from 'vue'

const props = defineProps({ compact: Boolean })
const cleaned = ref(false)
const raw = [
  ['001', 'dina  putri', '2026-06-01'],
  ['002', 'BAYU ADI', '02/06/2026'],
  ['002', 'BAYU ADI', '02/06/2026'],
  ['003', 'Nia  LESTARI', '2026-06-03'],
  ['004', 'bima PRASETYO', '04/06/2026'],
  ['005', 'Indah Sari', '2026-06-05'],
]
const unique = raw.filter((row, i) => raw.findIndex(other => other.every((v, j) => v === row[j])) === i)
const result = unique.map(([id, name, date]) => [
  id,
  name.toLowerCase().replace(/ +/g, ' ').replace(/\b\w/g, char => char.toUpperCase()),
  date.includes('-') ? date.split('-').reverse().join('/') : date,
])
const rows = computed(() => props.compact ? raw.slice(0, 3) : cleaned.value ? result : raw)
</script>

<template>
  <div class="work-demo" :class="{ mini: compact }">
    <div v-if="compact" class="caption">Customer list <span class="issue">1 duplicate</span></div>
    <template v-else>
      <span class="label">Excel · Sample customer list</span>
      <p class="mt-2">Compare the original records with the cleaned sheet. Repeated rows are marked in orange.</p>
      <div class="toolbar">
        <div class="choices" role="group" aria-label="Sheet version">
          <button :aria-pressed="!cleaned" @click="cleaned = false">Before</button>
          <button :aria-pressed="cleaned" @click="cleaned = true">After</button>
        </div>
        <strong aria-live="polite">{{ rows.length }} rows</strong>
      </div>
    </template>
    <div class="sheet">
      <table aria-label="Customer records">
        <thead><tr><th>ID</th><th>Name</th><th>Date</th></tr></thead>
        <tbody :key="String(cleaned)" class="changed">
          <tr v-for="(row, i) in rows" :key="i" :class="{ flag: !cleaned && !unique.includes(row) }">
            <td>{{ row[0] }}</td><td class="whitespace-pre-wrap">{{ row[1] }}</td><td>{{ row[2] }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="!compact" class="note">
      {{ cleaned ? 'I removed the extra copy of ID 002, fixed spacing and capitalization, and formatted all dates as DD/MM/YYYY.'
        : 'ID 002 appears twice with identical details. The dates also use two different formats.' }}
    </p>
  </div>
</template>

<style scoped>
.issue { background: #fff0e3; color: #8e3515; padding: .15rem .55rem; border-radius: .4rem; }
</style>
