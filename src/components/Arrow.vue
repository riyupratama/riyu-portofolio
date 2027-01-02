<script setup>
defineProps({ down: Boolean })
</script>

<template>
  <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17"
    class="arrow" :class="{ down }" stroke="currentColor" stroke-width="1.7" fill="none">
    <path :d="down ? 'M10 2V18M3 11L10 18L17 11' : 'M4 16L16 4M4 4H16V16'" />
  </svg>
</template>
