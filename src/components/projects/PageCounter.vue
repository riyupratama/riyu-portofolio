<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { countPages, folders, scans } from './scans.js'

const props = defineProps({ compact: Boolean })
const folder = ref(folders[0])
const files = computed(() => scans.filter(file => file.folder === folder.value))
const processed = ref(0)
const visible = computed(() => props.compact ? files.value : files.value.slice(0, processed.value))
const running = computed(() => processed.value > 0 && processed.value < files.value.length)
let timer

function reset(name) {
  clearInterval(timer)
  folder.value = name
  processed.value = 0
}

function run() {
  reset(folder.value)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    processed.value = files.value.length
    return
  }
  processed.value = 1
  timer = setInterval(() => {
    processed.value++
    if (!running.value) clearInterval(timer)
  }, 430)
}

onUnmounted(() => clearInterval(timer))
</script>

<template>
  <div class="work-demo counter" :class="{ mini: compact }">
    <template v-if="!compact">
      <span class="label">Python · Terminal simulation</span>
      <p class="mt-2">Choose a sample folder to count all its scanned pages. This simulation uses sample data and never reads files on your device.</p>
      <div class="toolbar">
        <div class="choices" role="group" aria-label="Sample folder">
          <button v-for="name in folders" :key="name" :aria-pressed="folder === name"
            @click="reset(name)">{{ name }}</button>
        </div>
        <button class="action" :disabled="running" @click="run">
          {{ running ? 'Counting…' : processed ? 'Count again' : 'Count pages' }}
        </button>
      </div>
    </template>
    <div class="terminal">
      <div class="caption"><span>Terminal</span><span class="folder">{{ folder }} · {{ files.length }} files</span></div>
      <code>PS &gt; python count_pages.py</code>
      <div class="lines">
        <div v-for="file in visible" :key="file.path" class="line changed">
          <span>{{ file.name }}</span><span>{{ file.pages }} pages</span>
        </div>
        <div v-if="!visible.length" class="ready">Ready to count<span aria-hidden="true"> ▋</span></div>
      </div>
      <div class="line total" role="status">
        <span>{{ running ? 'Counting…' : 'Total pages' }}</span>
        <strong>{{ visible.length ? countPages(visible) : '—' }}</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.work-demo.mini.counter { padding: 0; }
.terminal { background: #112e2b; color: white; padding: 1.35rem; border-radius: .85rem; }
.mini .terminal { padding: 1rem 1.2rem; }
.folder, code { color: #95ebcc; }
.lines, code { font: .93rem/1.9 ui-monospace, monospace; }
.lines { min-height: 7.6em; margin-top: .8rem; }
.ready { color: #c5ded8; }
.line { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
.total { border-top: 1px solid #44655f; margin-top: .8rem; padding-top: .65rem; font-weight: 700; }
.total strong { color: #93f1cd; font-size: 1.5em; }
.mini .caption { margin-bottom: .35rem; }
.mini :is(.lines, code) { font-size: .8rem; line-height: 1.55; }
.mini .lines { min-height: 0; margin-top: .4rem; }
.mini .total { margin-top: .5rem; padding-top: .3rem; }
@media (max-width: 380px) {
  .terminal, .mini .terminal { padding: .9rem; }
  .lines, code, .mini :is(.lines, code) { font-size: .73rem; }
}
</style>
