<script setup>
import { ref } from 'vue'
import Arrow from './Arrow.vue'

const expanded = ref(false)
const menu = ref(null)

function onFocusOut(event) {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
    expanded.value = false
  }
}

function closeMenu() {
  if (!expanded.value) return
  expanded.value = false
  menu.value.focus()
}
</script>

<template>
  <header @keydown.esc="closeMenu" @focusout="onFocusOut">
    <a href="#home" class="brand" @click="expanded = false">
      <img src="/favicon/navbar-logo-48.png" width="32" height="32" alt="" class="mix-blend-multiply">
      Riyu Pratama
    </a>
    <button class="flex min-h-11 items-center gap-2 md:hidden" ref="menu"
      aria-controls="navigation" :aria-expanded="expanded" @click="expanded = !expanded">
      {{ expanded ? 'Close' : 'Menu' }}
      <svg width="18" height="18" aria-hidden="true" stroke="currentColor" stroke-width="1.7">
        <path :d="expanded ? 'M3 3L15 15M3 15L15 3' : 'M1 6H17M1 12H17'" />
      </svg>
    </button>
    <nav id="navigation" aria-label="Main" :class="{ expanded }" @click="expanded = false">
      <a href="#work">Work</a>
      <a href="#projects">Experience</a>
      <a href="#skills">Skills</a>
      <a href="#about">About</a>
      <a href="#product">Services</a>
      <a href="#contact" class="inline-flex items-center gap-3 rounded-lg border border-[#94aea3] px-4">
        Get in touch <Arrow />
      </a>
    </nav>
    <div v-if="expanded" aria-hidden="true" class="fixed inset-x-0 bottom-0 top-[var(--nav)] -z-10 md:hidden"
      @click="closeMenu"></div>
  </header>
</template>

<style scoped>
header, nav, .brand { display: flex; align-items: center; }
header {
  position: sticky;
  top: 0;
  z-index: 10;
  height: var(--nav);
  background: var(--paper);
  box-shadow: 0 -1px var(--line) inset;
  justify-content: space-between;
  font-size: .875rem;
  font-weight: 650;
}
header::before {
  position: absolute;
  content: '';
  inset: 0 0 1px;
  box-shadow: 0 0 0 100vw var(--paper);
  clip-path: inset(0 -100vw);
  background: inherit;
  z-index: -1;
}
.brand { font-size: clamp(1.06rem, 1.65vw, 1.32rem); font-weight: 800; gap: .5rem; letter-spacing: -.04em; }
nav { gap: clamp(1rem, 2.4vw, 2.4rem); }
nav a { padding-block: .7rem; }
nav a:hover { color: var(--green); }
@media (max-width: 767px) {
  nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: calc(100dvh - var(--nav));
    overflow: auto;
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: 0 0 1rem 1rem;
    box-shadow: 0 14px 25px #10352914;
    padding: .7rem 1.25rem 1.2rem;
    gap: .25rem;
  }
  nav.expanded { display: grid; }
  nav a:last-child { justify-content: space-between; margin-top: .5rem; }
  .brand img { width: 26px; }
}

nav a:not(:last-child) { position: relative; }
@media (prefers-reduced-motion: no-preference) {
  nav.expanded { animation: appear 200ms ease-out; }
  @media (min-width: 768px) {
    nav a:not(:last-child)::after {
      content: '';
      position: absolute;
      inset: auto 0 4px;
      height: 2px;
      transform: scaleX(0);
      transform-origin: left;
      background: var(--green);
      transition: transform 220ms ease;
    }
    nav a:is(:hover, :focus-visible)::after { transform: scaleX(1); }
  }
  @supports (animation-timeline: scroll()) {
    header::after {
      content: '';
      position: absolute;
      inset: auto 0 0;
      height: 2px;
      background: var(--green);
      transform-origin: left;
      animation: progress linear both;
      animation-timeline: scroll(root);
    }
  }
}
@keyframes progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
</style>
