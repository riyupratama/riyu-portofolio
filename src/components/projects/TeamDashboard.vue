<script setup>
import { computed, ref } from 'vue'

defineProps({ compact: Boolean })
const teams = {
  'Team A': { target: 600, pages: [570, 620, 410, 640, 660] },
  'Team B': { target: 400, pages: [380, 410, 310, 420, 460] },
}
const days = [
  ['Mon', 'Monday', 'The first batch needed extra preparation.'],
  ['Tue', 'Tuesday', 'Both teams cleared their planned batches.'],
  ['Wed', 'Wednesday', 'A scanner outage delayed both teams. Reserve a backup scanner for the next batch.'],
  ['Thu', 'Thursday', 'Both teams processed some of the delayed pages.'],
  ['Fri', 'Friday', 'Both teams finished above their daily targets.'],
]

const team = ref('All teams')
const selected = ref(2)
const groups = computed(() => teams[team.value] ? [teams[team.value]] : Object.values(teams))
const target = computed(() => groups.value.reduce((sum, group) => sum + group.target, 0))
const totals = computed(() => days.map((_, i) => groups.value.reduce((sum, group) => sum + group.pages[i], 0)))
const actual = computed(() => totals.value.reduce((a, b) => a + b, 0))
const planned = computed(() => target.value * days.length)
const percent = computed(() => (100 * actual.value / planned.value).toFixed(1))
const gap = computed(() => totals.value[selected.value] - target.value)
const format = value => value.toLocaleString('en-US')
</script>

<template>
  <div class="work-demo" :class="{ mini: compact }">
    <div v-if="compact" class="caption">Weekly target <span class="ok">{{ percent }}% reached</span></div>
    <template v-else>
      <span class="label">Looker Studio · Sample week</span>
      <div class="toolbar">
        <div class="choices" role="group" aria-label="Team filter">
          <button v-for="name in ['All teams', ...Object.keys(teams)]" :key="name"
            :aria-pressed="team === name" @click="team = name">{{ name }}</button>
        </div>
      </div>
      <dl aria-live="polite">
        <div><dt>Pages done</dt><dd>{{ format(actual) }}</dd></div>
        <div><dt>Target</dt><dd>{{ format(planned) }}</dd></div>
        <div><dt>Reached</dt><dd>{{ percent }}%</dd></div>
      </dl>
      <p class="mt-5 text-sm">Select a day to compare digitized pages with the daily target.</p>
    </template>
    <div class="graph" :data-animate="compact || undefined">
      <div v-for="(day, i) in days" :key="day[0]" class="column" :style="{ '--i': i }">
        <component :is="compact ? 'div' : 'button'" class="bar"
          :aria-label="day[1] + ', ' + totals[i] + ' pages'" :aria-pressed="compact ? undefined : selected === i"
          @click="selected = i">
          <span :class="{ low: totals[i] < target }" :style="{ height: 75 * totals[i] / target + '%' }">
            <strong>{{ format(totals[i]) }}</strong>
          </span>
        </component>
        <span class="day">{{ day[0] }}</span>
      </div>
    </div>
    <div class="legend">Daily target · {{ format(target) }} pages</div>
    <div v-if="!compact" class="insight" aria-live="polite">
      <strong>{{ days[selected][1] }} · {{ Math.abs(gap) }} pages {{ gap < 0 ? 'below' : 'above' }} target</strong>
      <p>{{ days[selected][2] }}</p>
    </div>
  </div>
</template>

<style scoped>
dl { display: grid; grid-template-columns: repeat(3, 1fr); border-radius: .75rem; padding: 1rem .4rem; background: #edf6f0; text-align: center; }
dt { font-size: .8rem; color: var(--muted); }
dd { font-weight: 800; color: #006450; font-size: clamp(1.1rem, 5.4vw, 1.8rem); }
dl div + div { border-left: 1px solid #c2d8cf; }
.graph { display: flex; position: relative; margin-block: .6rem 2rem; height: clamp(9rem, 22vh, 13rem); background: linear-gradient(#e8eeeb 1px, transparent 1px) 0 bottom / 100% 25%; }
.column { width: 20%; text-align: center; }
.graph::after, .legend::before { content: ''; border-top: 1.5px dashed #57776c; }
.graph::after { position: absolute; inset: 25% 0 auto; pointer-events: none; }
.bar { width: 100%; height: 100%; display: flex; align-items: end; justify-content: center; border-radius: .45rem; }
.bar span { position: relative; width: 63%; max-width: 5rem; background: #00755e; border-radius: .35rem .35rem 0 0; }
.bar .low { background: #a34d23; }
.bar strong { position: absolute; z-index: 1; inset: .5rem 0 auto; font-size: clamp(.64rem, 2.65vw, .84rem); color: white; }
.bar[aria-pressed="true"], button.bar:hover { background: #e1f1ea; }
.day { font-size: .8rem; }
.legend { display: flex; gap: .55rem; align-items: center; color: #416259; font-size: .82rem; }
.legend::before { width: 1.8rem; }
.insight { margin-top: 1rem; padding: .9rem 1rem; font-size: .9rem; border-radius: .75rem; background: #f3f6f3; }
.mini .graph { height: 6rem; }
.mini .bar strong { font-size: .65rem; }
@media (prefers-reduced-motion: no-preference) {
  .bar span { transition: height .35s ease; }
  .graph.in-view .bar span, .work-demo:not(.mini) .bar span {
    animation: grow 520ms calc(var(--i) * 65ms) cubic-bezier(.2,.8,.25,1) backwards;
  }
  .mini .graph.in-view .bar span {
    animation-duration: 900ms;
    animation-delay: calc(var(--i) * 80ms);
    animation-timing-function: cubic-bezier(.32,.08,.22,1);
  }
  @keyframes grow { from { clip-path: inset(100% 0 0); } to { clip-path: inset(0); } }
}
@media (max-width: 380px) {
  .mini .bar strong { display: none; }
  .bar span { width: 80%; }
  dt { font-size: .73rem; }
}
</style>
