<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Arrow from './Arrow.vue'

defineProps({ example: { type: String, required: true } })

// Excerpts from the original workbooks shown in the project dialogs.
const customers = [
  ['002', 'Jane Smith'],
  ['003', 'Michael Johnson'],
  ['004', 'Sarah Connor'],
]
const sales = [
  { brand: 'Ford', amount: 381000 },
  { brand: 'BMW', amount: 310000 },
  { brand: 'Tesla', amount: 290000 },
]

const sample = ref(null)
const visible = ref(false)
let observer
onMounted(() => {
  if (!('IntersectionObserver' in window) || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .45) return
    visible.value = true
    observer.disconnect()
  }, { threshold: .45 })
  observer.observe(sample.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <figure ref="sample" class="sample" :class="[example, { visible }]">
    <template v-if="example === 'split'">
      <div class="raw">
        <div>2026-01-02,Toyota,RAV4,SUV,Silver,2023,12500,27000</div>
        <div>2026-01-05,Honda,Civic,Sedan,Black,2021,35000,18500</div>
      </div>
      <Arrow down class="mx-auto my-3 size-5 text-primary" />
      <table aria-label="Four of the eight fields after splitting the data">
        <thead><tr><th>Date sold</th><th>Brand</th><th>Model</th><th>Sale price</th></tr></thead>
        <tbody>
          <tr><td>02 Jan 2026</td><td>Toyota</td><td>RAV4</td><td>$27,000</td></tr>
          <tr><td>05 Jan 2026</td><td>Honda</td><td>Civic</td><td>$18,500</td></tr>
        </tbody>
      </table>
    </template>

    <template v-else-if="example === 'cleanup'">
      <figcaption>Customer records</figcaption>
      <ul class="sheet">
        <li v-for="[id, name] in customers" :key="id">
          <span class="code">{{ id }}</span>{{ name }}
          <svg width="18" height="18" fill="none" stroke="var(--green)" stroke-width="2" aria-hidden="true">
            <path d="m2 9 5 5 9-10" />
          </svg>
        </li>
        <li class="duplicate" aria-hidden="true">
          <span class="code">003</span>Michael Johnson <span>Duplicate</span>
        </li>
      </ul>
    </template>

    <template v-else>
      <figcaption>Top 3 brands by sales · USD</figcaption>
      <ul class="sheet">
        <li v-for="row in sales" :key="row.brand">
          {{ row.brand }}
          <span class="track"><span :style="{ width: row.amount / sales[0].amount * 100 + '%' }"></span></span>
          <span class="code">${{ row.amount.toLocaleString('en-US') }}</span>
        </li>
      </ul>
    </template>
  </figure>
</template>

<style scoped>
.sample {
  background: linear-gradient(130deg, #e1f2e9, #b7ddd1);
  padding: 6%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  container-type: inline-size;
}
.raw, table, .sheet {
  font: 500 clamp(.72rem, 3.2cqw, .9rem)/1.55 ui-monospace, 'Liberation Mono', monospace;
  border-radius: .65rem;
  overflow: hidden;
  background: white;
  box-shadow: 0 6px 20px #2040310c;
}
.raw { padding: 3% 4%; color: var(--muted); font-size: min(3cqw, .875rem); }
table { border-collapse: separate; border-spacing: 0; }
th, td { padding: 2% 3%; text-align: left; }
th { background: #075b4c; color: white; font: 650 1em Manrope, sans-serif; }
td { border-top: 1px solid #e5ede9; }
tr > :last-child { text-align: right; }

.cleanup { background: #e9efea; }
.sales { background: #dcece9; }
figcaption { font-weight: 700; font-size: .85rem; color: #32584e; margin-bottom: .8rem; }
.sheet { position: relative; font-family: inherit; font-weight: 650; }
li { display: grid; align-items: center; grid-template-columns: 3em 1fr auto; gap: 3%; padding: 0 5%; height: 3.1em; }
li + li { border-top: 1px solid #e5ede9; }
.code { font-family: ui-monospace, monospace; font-weight: 500; }
.duplicate {
  position: absolute;
  inset: auto 0 0;
  color: #973a23;
  background: #ffebe4;
  opacity: 0;
  font-size: inherit;
}
.track { border-radius: 4px; background: #e5f2ed; }
.track span { display: block; height: .85em; border-radius: inherit; background: var(--green); transform-origin: left; }

@media (prefers-reduced-motion: no-preference) {
  .visible .raw { animation: appear 420ms ease-out backwards; }
  .visible .arrow { animation: appear 320ms 250ms ease-out backwards; }
  .visible table { animation: appear 420ms 460ms ease-out backwards; }
  .visible td { animation: appear 380ms 620ms ease-out backwards; }
  .visible td:nth-child(2) { animation-delay: 700ms; }
  .visible td:nth-child(3) { animation-delay: 780ms; }
  .visible td:nth-child(4) { animation-delay: 860ms; }
  .visible .duplicate { animation: remove-copy 1.6s ease-in-out backwards; }
  .cleanup.visible li:nth-child(3) { animation: appear 400ms 1.2s ease-out backwards; }
  .visible .sheet svg { animation: appear 350ms 1.4s ease-out backwards; }
  .visible .track span { animation: grow 900ms cubic-bezier(.3,.75,.35,1) backwards; }
  .visible li:nth-child(2) .track span { animation-delay: 150ms; }
  .visible li:nth-child(3) .track span { animation-delay: 300ms; }
}

@keyframes grow { from { transform: scaleX(0); } }
@keyframes remove-copy {
  0%, 62% { opacity: 1; transform: translateX(0); }
  100% { opacity: 0; transform: translateX(55%); }
}
</style>
