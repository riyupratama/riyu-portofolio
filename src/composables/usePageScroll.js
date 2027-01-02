import { onMounted, onUnmounted } from 'vue'

const easeOut = t => 1 - (1 - t) ** 3
const easeInOut = t => t * t * (3 - 2 * t)
const clampY = y => Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight))

export function usePageScroll() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const mouse = matchMedia('(hover: hover) and (pointer: fine)')
  let frame
  let wheelTarget = null
  let lastFrame

  function stop() {
    cancelAnimationFrame(frame)
    wheelTarget = null
  }

  function animate(to, duration, easing, start = performance.now()) {
    const from = scrollY
    function step(now) {
      lastFrame = now
      const t = Math.max(0, Math.min(1, (now - start) / duration))
      window.scrollTo({ top: from + (to - from) * easing(t), behavior: 'instant' })
      if (t < 1) frame = requestAnimationFrame(step)
      else stop()
    }
    frame = requestAnimationFrame(step)
  }

  function scrollToSection(target, instant = false) {
    stop()
    if (instant || reduced.matches) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' })
      return
    }
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    const to = clampY(scrollY + target.getBoundingClientRect().top - offset)
    animate(to, Math.min(880, 340 + Math.abs(to - scrollY) * .24), easeInOut)
  }

  function onWheel(event) {
    const pending = wheelTarget
    stop()
    const { deltaMode, deltaY, deltaX } = event
    // Leave fine trackpad movements, zoom, horizontal scrolling and nested controls native.
    if (!mouse.matches || reduced.matches || !event.cancelable || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        !deltaY || deltaX || deltaMode === WheelEvent.DOM_DELTA_PAGE ||
        (deltaMode === WheelEvent.DOM_DELTA_PIXEL && Math.abs(deltaY) < 40) ||
        event.target.closest('dialog, select, input, textarea, nav.expanded') ||
        document.querySelector('dialog[open]')) return

    const pixels = deltaMode === WheelEvent.DOM_DELTA_LINE ? deltaY * 16 : deltaY
    // Accumulate successive notches, but reverse from the current position immediately.
    const continuing = pending !== null && (pending - scrollY) * pixels > 0
    const base = continuing ? pending : scrollY
    const to = clampY(base + pixels * .9)
    if (to === scrollY) return
    event.preventDefault()
    wheelTarget = to
    // High-frequency wheels can send a new event before every animation frame.
    if (!continuing) lastFrame = performance.now()
    animate(to, 220, easeOut, lastFrame)
  }

  function bindWheel() {
    stop()
    window.removeEventListener('wheel', onWheel)
    window.addEventListener('wheel', onWheel, { passive: !mouse.matches || reduced.matches })
  }

  const interrupts = ['pointerdown', 'touchstart', 'keydown', 'blur']
  onMounted(() => {
    bindWheel()
    mouse.addEventListener('change', bindWheel)
    reduced.addEventListener('change', bindWheel)
    interrupts.forEach(type => window.addEventListener(type, stop, { passive: true }))
  })
  onUnmounted(() => {
    stop()
    window.removeEventListener('wheel', onWheel)
    mouse.removeEventListener('change', bindWheel)
    reduced.removeEventListener('change', bindWheel)
    interrupts.forEach(type => window.removeEventListener(type, stop))
  })
  return scrollToSection
}
