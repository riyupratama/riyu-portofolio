<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Arrow from './Arrow.vue'

const expanded = ref(false)
const menu = ref(null)
const floating = ref(false)

function updateHeader() {
  floating.value = window.scrollY > 16
}

onMounted(() => {
  updateHeader()
  window.addEventListener('scroll', updateHeader, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', updateHeader))

function onFocusOut(event) {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
    expanded.value = false
  }
}

function closeMenu() {
  if (!expanded.value) return
  expanded.value = false
  menu.value.focus({ preventScroll: true })
}
</script>

<template>
  <header :class="{ floating }" @keydown.esc="closeMenu" @focusout="onFocusOut">
    <a href="#home" class="brand" @click="expanded = false">
      <img src="/favicon/navbar-logo-48.png" width="32" height="32" alt="" class="mix-blend-multiply">
      Riyu Pratama
    </a>
    <button ref="menu" type="button" class="toggle grid size-11 place-items-center rounded-full md:hidden"
      :aria-label="expanded ? 'Close navigation' : 'Open navigation'"
      aria-controls="navigation" :aria-expanded="expanded" @click="expanded = !expanded">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor"
        stroke-width="1.9" stroke-linecap="round">
        <path d="M3 6h18" />
        <path d="M3 12h18" />
        <path d="M3 18h18" />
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
  /* Keep the header height stable so anchor links and the dropdown stay aligned. */
  header { background: transparent; box-shadow: none; }
  header::before {
    inset: 0 -5.5vw;
    background: var(--paper);
    clip-path: none;
    box-shadow: 0 -1px var(--line) inset;
  }
  header.floating { padding: .5rem .55rem 0 1.05rem; }
  header.floating::before {
    inset: .625rem 0 .125rem;
    border-radius: 2rem;
    background: rgb(251 252 248 / 96%);
    box-shadow: inset 0 0 0 1px #ffffffda, 0 0 0 1px #154e3c14, 0 6px 20px #0e39251a;
  }
  header.floating::after { inset: auto 1.9rem .125rem; border-radius: 1rem; }
  .toggle { margin-right: -.6rem; }
  .floating .toggle { margin-right: 0; }
  .toggle path { transform-origin: center; }
  .toggle[aria-expanded="true"] path:first-child { transform: rotate(45deg) translateY(6px); }
  .toggle[aria-expanded="true"] path:nth-child(2) { opacity: 0; }
  .toggle[aria-expanded="true"] path:last-child { transform: rotate(-45deg) translateY(-6px); }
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
  .floating nav {
    top: calc(100% + .45rem);
    max-height: calc(100dvh - var(--nav) - 1rem);
    border-radius: 1.25rem;
  }
  @supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
    header.floating::before, .floating nav {
      background: rgb(251 253 249 / 76%);
      -webkit-backdrop-filter: blur(18px) saturate(150%);
      backdrop-filter: blur(18px) saturate(150%);
    }
    .floating nav { background: rgb(251 253 249 / 91%); }
  }
  @media (prefers-reduced-motion: no-preference) {
    header { transition: padding 240ms ease; }
    header::before {
      transition: inset 240ms ease, border-radius 240ms ease, background-color 240ms ease, box-shadow 240ms ease;
    }
    .toggle { transition: margin 240ms ease; }
    .toggle path { transition: transform 200ms ease, opacity 150ms ease; }
  }
  nav.expanded { display: grid; }
  nav a:last-child { justify-content: space-between; margin-top: .5rem; }
  .brand img { width: 28px; }
  /* Blending the logo with the page isolates the header from the backdrop. */
  .floating .brand img { mix-blend-mode: normal; border-radius: 50%; }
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
