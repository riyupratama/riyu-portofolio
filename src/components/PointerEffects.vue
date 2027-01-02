<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const halo = ref(null)
const ripple = ref(null)
const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
let listeners
let buttons
let active
let frame

function resetButton() {
  active?.style.removeProperty('translate')
  active = null
}

function hide() {
  cancelAnimationFrame(frame)
  halo.value.classList.remove('visible')
  resetButton()
}

function move(event) {
  if (event.pointerType !== 'mouse' || event.target.closest('dialog')) return hide()
  const { clientX: x, clientY: y, target } = event
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    // Measure before writing styles, at most once per frame.
    const nearby = buttons.find(button => {
      const r = button.getBoundingClientRect()
      return r.width && x > r.left - 16 && x < r.right + 16 && y > r.top - 16 && y < r.bottom + 16
    })
    if (nearby !== active) resetButton()
    if (nearby) {
      const r = nearby.getBoundingClientRect()
      const dx = (x - r.left - r.width / 2) * .065
      const dy = (y - r.top - r.height / 2) * .1
      nearby.style.translate = dx + 'px ' + dy + 'px'
      active = nearby
    }

    const ring = halo.value
    ring.style.translate = x + 'px ' + y + 'px'
    ring.classList.toggle('over', !!target.closest('a, button, .project'))
    ring.classList.add('visible')
  })
}

function pulse(event) {
  if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('dialog')) return
  const el = ripple.value
  el.style.translate = event.clientX + 'px ' + event.clientY + 'px'
  el.getAnimations().forEach(animation => animation.cancel())
  el.animate([{ scale: .45, opacity: .8 }, { scale: 2.2, opacity: 0 }], {
    duration: 430, easing: 'ease-out',
  })
}

function listen() {
  listeners?.abort()
  hide()
  if (!enabled.matches) return
  listeners = new AbortController()
  const options = { signal: listeners.signal, passive: true }
  window.addEventListener('pointermove', move, options)
  window.addEventListener('pointerdown', pulse, options)
  window.addEventListener('blur', hide, options)
  window.addEventListener('scroll', hide, options)
  document.documentElement.addEventListener('pointerleave', hide, options)
}

onMounted(() => {
  buttons = [...document.querySelectorAll('.magnetic')]
  enabled.addEventListener('change', listen)
  listen()
})
onUnmounted(() => {
  enabled.removeEventListener('change', listen)
  cancelAnimationFrame(frame)
  listeners?.abort()
  resetButton()
})
</script>

<template>
  <div aria-hidden="true" class="pointer-effects">
    <span ref="halo" class="halo"></span>
    <span ref="ripple" class="ripple"></span>
  </div>
</template>

<style scoped>
.pointer-effects { display: none; }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .pointer-effects {
    display: block;
    position: fixed;
    inset: 0;
    overflow: hidden;
    z-index: 40;
    pointer-events: none;
  }
  .pointer-effects span {
    position: absolute;
    top: -14px;
    left: -14px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    opacity: 0;
    border: 1px solid #00846ad9;
    box-shadow: 0 0 0 1px #ffffff70;
  }
  .halo:not(.visible) { display: none; }
  .halo.visible {
    background: #24be920f;
    opacity: 1;
    transition: translate 115ms ease-out, opacity 140ms, scale 200ms, background-color 200ms;
  }
  .halo.over { scale: 1.55; background: #33d7a51f; }
  .ripple { background: #50e5af33; }
  :global(.magnetic) { transition: translate 160ms ease-out, transform 180ms, color 180ms, background-color 180ms; }
}
</style>
