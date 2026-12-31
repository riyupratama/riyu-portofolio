<script setup>
import { computed, ref } from 'vue'
import { customers, vehicles, sales, usd } from './workData.js'

defineProps({ example: { type: String, required: true } })

const sortBy = ref('amount')
const descending = ref(true)
const columns = { amount: 'Sales', profit: 'Profit', margin: 'Margin' }

function summarize(brand, amount, cost) {
  const profit = amount - cost
  return { brand, amount, profit, margin: profit / amount }
}

const rows = sales.map(({ brand, amount, cost }) => summarize(brand, amount, cost))
const total = summarize('Total',
  sales.reduce((sum, row) => sum + row.amount, 0),
  sales.reduce((sum, row) => sum + row.cost, 0),
)
const ranked = computed(() => [...rows].sort((a, b) =>
  (b[sortBy.value] - a[sortBy.value]) * (descending.value ? 1 : -1)
))

function sort(key) {
  descending.value = key === sortBy.value ? !descending.value : true
  sortBy.value = key
}
</script>

<template>
  <div class="detail">
    <template v-if="example === 'sales'">
      <p class="label">Excel PivotTable · Sample data in USD</p>
      <p class="summary">
        Ford led sales at <strong>$381,000</strong>. Chevrolet had the highest profit
        margin at <strong>15.6%</strong> despite having the lowest sales.
      </p>
      <table aria-label="Vehicle sales and profit by brand in US dollars">
        <thead>
          <tr>
            <th scope="col">Brand</th>
            <th v-for="(label, key) in columns" :key="key" scope="col"
              :aria-sort="sortBy === key ? (descending ? 'descending' : 'ascending') : undefined">
              <button @click="sort(key)">
                {{ label }} <span aria-hidden="true">{{ sortBy !== key ? '↕' : descending ? '↓' : '↑' }}</span>
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in ranked" :key="row.brand">
            <th scope="row">{{ row.brand }}</th>
            <td>{{ usd(row.amount) }}</td>
            <td>{{ usd(row.profit) }}</td>
            <td>{{ (row.margin * 100).toFixed(1) }}%</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">{{ total.brand }}</th>
            <td>{{ usd(total.amount) }}</td>
            <td>{{ usd(total.profit) }}</td>
            <td>{{ (total.margin * 100).toFixed(1) }}%</td>
          </tr>
        </tfoot>
      </table>
    </template>
    <template v-else-if="example === 'split'">
      <p class="label">Excel · Data structuring</p>
      <p class="summary">I split each comma-separated record into eight fields. Here are two sales from the sample.</p>
      <table aria-label="Eight fields from two vehicle sales">
        <thead><tr><th>Field</th><th>Sale 01</th><th>Sale 02</th></tr></thead>
        <tbody>
          <tr v-for="[field, first, second] in vehicles" :key="field">
            <th scope="row">{{ field }}</th><td>{{ first }}</td><td>{{ second }}</td>
          </tr>
        </tbody>
      </table>
    </template>
    <template v-else>
      <p class="label">Excel · Data cleanup</p>
      <p class="summary">I standardized the names and removed the duplicate entry for customer 003. Each ID now appears once.</p>
      <table aria-label="Sample of cleaned customer records">
        <thead><tr><th>Customer ID</th><th>Full name</th></tr></thead>
        <tbody>
          <tr v-for="[id, name] in customers" :key="id"><th scope="row">{{ id }}</th><td>{{ name }}</td></tr>
        </tbody>
      </table>
    </template>
  </div>
</template>

<style scoped>
.detail { padding: clamp(1rem, 4vw, 2.25rem); }
.summary { max-width: 64ch; margin: .75rem 0 1.5rem; }
strong { color: var(--ink); }
table { width: 100%; font-size: .94rem; font-variant-numeric: tabular-nums; }
th, td { text-align: right; padding-inline: 1rem; height: 3rem; }
th:first-child { text-align: left; }
thead { background: #f3f6f4; color: var(--muted); }
thead th, tfoot { font-weight: 750; }
tbody tr { border-bottom: 1px solid var(--line); }
tbody th { font-weight: 600; }
tbody tr:hover { background: var(--paper); }
tfoot { color: #075b4c; background: #e3f3ec; }
button { min-height: 44px; white-space: nowrap; }
[aria-sort], button:hover { color: var(--green); }
@media (max-width: 600px) {
  table { font-size: clamp(.69rem, 3.35vw, .89rem); }
  th, td { padding-inline: .2rem; height: 2.7rem; }
}
</style>
