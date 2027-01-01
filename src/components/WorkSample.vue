<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

import { sales, usd } from './workData.js'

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
  <figure ref="sample" class="sample sales" :class="{ visible }">
    <figcaption>Top 3 brands by sales · USD</figcaption>
    <ul class="sheet">
      <li v-for="row in sales.slice(0, 3)" :key="row.brand">
        {{ row.brand }}
        <span class="track"><span :style="{ width: row.amount / sales[0].amount * 100 + '%' }"></span></span>
        <span class="code">{{ usd(row.amount) }}</span>
      </li>
    </ul>
  </figure>
</template>

<style scoped>
.sample {
  padding: 6%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  container-type: inline-size;
}
.sheet {
  position: relative;
  font-size: clamp(.72rem, 3.2cqw, .9rem);
  font-weight: 650;
  line-height: 1.55;
  border-radius: .65rem;
  overflow: hidden;
  background: white;
  box-shadow: 0 6px 20px #2040310c;
}
.sales { background: #dcece9; }
figcaption { font-weight: 700; font-size: .85rem; color: #32584e; margin-bottom: .8rem; }
li { display: grid; align-items: center; grid-template-columns: 3em 1fr auto; gap: 3%; padding: 0 5%; height: 3.1em; }
li + li { border-top: 1px solid #e5ede9; }
.code { font-family: ui-monospace, monospace; font-weight: 500; }
.track { border-radius: 4px; background: #e5f2ed; }
.track span { display: block; height: .85em; border-radius: inherit; background: var(--green); transform-origin: left; }

@media (prefers-reduced-motion: no-preference) {
  .visible .track span { animation: grow 900ms cubic-bezier(.3,.75,.35,1) backwards; }
  .visible li:nth-child(2) .track span { animation-delay: 150ms; }
  .visible li:nth-child(3) .track span { animation-delay: 300ms; }
}

@keyframes grow { from { transform: scaleX(0); } }
</style>
