<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Arrow from './Arrow.vue'

const header = ref(null)
const expanded = ref(false)
const menu = ref(null)
const floating = ref(false)
const current = ref('')
const links = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'product', label: 'Services' },
  { id: 'contact', label: 'Get in touch' },
]
let sections = []
let destination
let servicesSince = 0
let contactTimer

function updateHeader(event) {
  if (event?.type === 'focusin') {
    destination = sections.includes(event.target) ? event.target : null
    if (!destination) return
  }
  clearTimeout(contactTimer)
  floating.value = window.scrollY > 16
  const { scrollHeight, clientHeight, clientWidth } = document.documentElement
  const end = scrollHeight - clientHeight
  const marker = Math.max(96, clientHeight * .24)

  // Explicit links can share a landing position near the bottom of the page.
  if (destination) {
    const landing = Math.min(end, destination.offsetTop - header.value.offsetHeight)
    if (Math.abs(window.scrollY - landing) <= .5) {
      current.value = destination.id
      destination = null
      return
    }
  }

  // Work backwards from the footer. On desktop, reserve scroll distance for
  // short sections that cannot reach the usual marker before the page ends.
  let start = end
  for (const section of sections) {
    if (clientWidth >= 768 && section.id !== 'contact') {
      start -= Math.min(240, section.offsetHeight * .7)
    }
    start = Math.min(start, section.offsetTop - marker)
    if (window.scrollY >= start - 1) {
      // Keep a quick wheel flick from cutting off the Services underline.
      if (clientWidth >= 768 && current.value === 'product' && section.id === 'contact') {
        const remaining = 550 - (performance.now() - servicesSince)
        if (remaining > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          contactTimer = setTimeout(updateHeader, Math.ceil(remaining))
          return
        }
      }
      if (section.id === 'product' && current.value !== 'product') servicesSince = performance.now()
      current.value = section.id
      return
    }
  }
  current.value = ''
}

onMounted(() => {
  sections = links.map(link => document.getElementById(link.id)).reverse()
  updateHeader()
  window.addEventListener('scroll', updateHeader, { passive: true })
  window.addEventListener('resize', updateHeader)
  window.addEventListener('focusin', updateHeader)
})
onUnmounted(() => {
  clearTimeout(contactTimer)
  window.removeEventListener('scroll', updateHeader)
  window.removeEventListener('resize', updateHeader)
  window.removeEventListener('focusin', updateHeader)
})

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
  <header ref="header" :class="{ floating }" @keydown.esc="closeMenu" @focusout="onFocusOut">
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
      <a v-for="(link, i) in links" :key="link.id" :href="'#' + link.id"
        :aria-current="current === link.id ? 'location' : undefined" :style="{ '--i': i }"
        :class="{ 'magnetic inline-flex items-center gap-3 rounded-lg border border-[#94aea3] px-4': link.id === 'contact' }">
        {{ link.label }} <Arrow v-if="link.id === 'contact'" />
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
nav a:hover, nav a[aria-current] { color: var(--green); }
nav a:last-child[aria-current] { background: var(--green); color: white; border-color: var(--green); }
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
    display: grid;
    visibility: hidden;
    opacity: 0;
    pointer-events: none;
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
    .toggle { transition: margin 240ms ease, background-color 180ms, scale 160ms; }
    .toggle:active { scale: .88; background-color: #00755e19; }
    .toggle path { transition: transform 200ms ease, opacity 150ms ease; }
    nav {
      transform-origin: top right;
      transform: translateY(-8px) scale(.97);
      transition: opacity 160ms, transform 200ms ease-out, visibility 160ms;
    }
    nav.expanded { transform: none; }
    nav.expanded a { animation: appear 220ms calc(var(--i) * 28ms) ease-out backwards; }
  }
  nav.expanded { visibility: visible; opacity: 1; pointer-events: auto; }
  nav a:not(:last-child)[aria-current]::after {
    content: '';
    position: absolute;
    inset: calc(50% - 3px) .5rem auto auto;
    width: 6px;
    height: 6px;
    background: currentColor;
    border-radius: 50%;
  }
  nav a:last-child { justify-content: space-between; margin-top: .5rem; }
  .brand img { width: 28px; }
  /* Blending the logo with the page isolates the header from the backdrop. */
  .floating .brand img { mix-blend-mode: normal; border-radius: 50%; }
}

nav a:not(:last-child) { position: relative; }
@media (min-width: 768px) {
  nav a:not(:last-child)::after {
    content: '';
    position: absolute;
    inset: auto 0 4px;
    height: 2px;
    transform: scaleX(0);
    transform-origin: left;
    background: var(--green);
  }
  nav a:is(:hover, :focus-visible, [aria-current])::after { transform: scaleX(1); }
}
@media (prefers-reduced-motion: no-preference) {
  @media (min-width: 768px) {
    nav a:not(:last-child)::after { transition: transform 220ms ease; }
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
