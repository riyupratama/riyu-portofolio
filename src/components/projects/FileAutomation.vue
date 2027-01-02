<script setup>
import { computed, onUnmounted, ref } from 'vue'

defineProps({ compact: Boolean })
const files = ['scan_01.pdf', 'scan_02.pdf', 'scan_03.pdf', 'scan_04.pdf']
const tasks = {
  Rename: {
    result: file => file.replace('scan_', 'INV-2026-'),
    formula: '="Rename-Item -LiteralPath \'"&A2&"\' -NewName \'"&B2&"\' -WhatIf"',
    command: (file, name) => `Rename-Item -LiteralPath '${file}' -NewName '${name}' -WhatIf`,
  },
  Move: {
    result: file => 'Archive/' + file,
    formula: '="Move-Item -LiteralPath \'"&A2&"\' -Destination \'"&B2&"\' -WhatIf"',
    command: (file, path) => `Move-Item -LiteralPath '${file}' -Destination '${path}' -WhatIf`,
  },
  Delete: {
    result: () => 'Delete',
    formula: '="Remove-Item -LiteralPath \'"&A2&"\' -WhatIf"',
    command: file => `Remove-Item -LiteralPath '${file}' -WhatIf`,
  },
}
const mode = ref('Rename')
const task = computed(() => tasks[mode.value])
const count = ref(0)
const running = computed(() => count.value > 0 && count.value < files.length)
let timer
function reset(name) {
  clearInterval(timer)
  mode.value = name
  count.value = 0
}
function simulate() {
  reset(mode.value)
  count.value++
  timer = setInterval(() => {
    if (++count.value === files.length) clearInterval(timer)
  }, 420)
}
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <div v-if="compact" class="work-demo mini terminal">
    <div class="caption"><span>PowerShell</span><span class="badge">Simulation</span></div>
    <code>PS &gt; Rename-Item</code>
    <div v-for="file in files.slice(0, 3)" :key="file" class="file">
      <span>{{ file }}</span><span>→</span><span>{{ task.result(file) }}</span>
    </div>
  </div>
  <div v-else class="work-demo">
    <span class="label">Excel · PowerShell simulation</span>
    <p class="mt-2">Choose an operation to see how each spreadsheet row becomes a command. This demo only changes sample data on screen.</p>
    <div class="toolbar">
      <div class="choices" role="group" aria-label="File operation">
        <button v-for="(_, name) in tasks" :key="name" :aria-pressed="mode === name" @click="reset(name)">{{ name }}</button>
      </div>
      <button class="action" :disabled="running" @click="simulate">
        {{ running ? 'Running…' : count ? 'Run again' : 'Run simulation' }}
      </button>
    </div>
    <div class="sheet">
      <table aria-label="Batch preview">
        <thead><tr><th>A · Source</th><th>{{ mode === 'Delete' ? 'Action' : 'B · Destination' }}</th><th>Status</th></tr></thead>
        <tbody>
          <tr v-for="(file, i) in files" :key="file">
            <td>{{ file }}</td><td>{{ task.result(file) }}</td>
            <td :class="{ ok: i < count }">{{ i < count ? mode === 'Delete' ? 'Removed' : 'Done' : 'Ready' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="mt-3 flex items-center gap-3 text-sm font-bold" role="status">
      <progress :value="count" :max="files.length"></progress> {{ count }} / {{ files.length }}
    </div>
    <div class="terminal mt-4">
      <strong>Excel formula · row 2</strong>
      <code>{{ task.formula }}</code>
      <strong>PowerShell preview</strong>
      <code>{{ task.command(files[0], task.result(files[0])) }}</code>
    </div>
  </div>
</template>

<style scoped>
.terminal, .work-demo.mini.terminal { background: #112e2b; color: white; padding: 1.1rem; border-radius: .85rem; }
.terminal { font-size: .8rem; }
.badge { color: #b1e9d9; font-weight: 600; }
code { display: block; color: #91eccb; overflow-wrap: anywhere; margin-top: .35rem; }
code + strong { display: block; margin-top: .9rem; }
.file { display: flex; align-items: center; justify-content: space-between; gap: .1rem; font: clamp(.66rem, 2.7vw, .82rem)/2.6 monospace; }
.file span:nth-child(2) { color: #81d3b7; }
progress { flex: 1; min-width: 0; height: .55rem; accent-color: var(--green); }
td { overflow-wrap: anywhere; }
</style>
