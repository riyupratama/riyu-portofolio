<template>
    <div
        ref="cursor"
        aria-hidden="true"
        class="pointer-events-none fixed left-0 top-0 z-[100] flex h-8 w-8 items-center justify-center rounded-full border border-primary/50 bg-primary/10 opacity-0 transition-opacity duration-150"
    >
        <span class="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(22,160,133,0.45)]"></span>
    </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const cursor = ref(null)
let targetX = 0
let targetY = 0
let currentX = 0
let currentY = 0
let animationFrame = 0
let isVisible = false

const animateCursor = () => {
    currentX += (targetX - currentX) * 0.2
    currentY += (targetY - currentY) * 0.2

    if (cursor.value) {
        cursor.value.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
    }

    if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        animationFrame = requestAnimationFrame(animateCursor)
    } else {
        animationFrame = 0
    }
}

const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return

    targetX = event.clientX
    targetY = event.clientY

    if (!isVisible) {
        currentX = targetX
        currentY = targetY
        isVisible = true
        cursor.value.style.opacity = '1'
        cursor.value.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
    }

    if (!animationFrame) {
        animationFrame = requestAnimationFrame(animateCursor)
    }
}

const handlePointerLeave = (event) => {
    if (!event.relatedTarget && cursor.value) {
        isVisible = false
        cursor.value.style.opacity = '0'
    }
}

onMounted(() => {
    const supportsCursorFollower = window.matchMedia(
        '(pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches

    if (supportsCursorFollower) {
        window.addEventListener('pointermove', handlePointerMove, { passive: true })
        window.addEventListener('pointerout', handlePointerLeave)
    }
})

onUnmounted(() => {
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerout', handlePointerLeave)
    if (animationFrame) cancelAnimationFrame(animationFrame)
})
</script>
