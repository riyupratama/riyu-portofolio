<template>
    <nav ref="navbar" class="fixed top-4 left-1/2 z-50 w-max max-w-[calc(100%-2rem)] -translate-x-1/2">
        <div
            class="flex items-center justify-between gap-2 overflow-hidden rounded-full border border-gray-100 bg-white px-3 py-2 shadow-lg shadow-gray-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-xl hover:shadow-gray-900/20 md:gap-2 md:px-2 lg:gap-4 lg:px-4">

            <!-- Logo / Name -->
            <a href="#home" @click.prevent="handleLogoClick" :aria-expanded="isOpen"
                aria-controls="mobile-menu"
                class="flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap font-normal text-base transition-colors duration-200 hover:text-primary lg:text-lg">
                <img src="/favicon/navbar-logo-48.png" alt="" width="48" height="48" class="h-7 w-7">
                <span>Riyu R Pratama</span>
            </a>

            <!-- Desktop Menu -->
            <div class="hidden shrink-0 items-center gap-1 overflow-hidden transition-[max-width,opacity,transform] duration-300 md:flex"
                :class="isCompact ? 'max-w-0 scale-x-0 opacity-0' : 'max-w-[32rem] scale-x-100 opacity-100'"
                :aria-hidden="isCompact" :inert="isCompact">
                <button @click="scrollToSection('about')"
                    class="button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm">About</button>
                <button @click="scrollToSection('skills')"
                    class="button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm">Skills</button>
                <button @click="scrollToSection('projects')"
                    class="button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm">Projects</button>
                <button @click="scrollToSection('product')"
                    class="button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm">Product</button>
                <button @click="scrollToSection('contact')"
                    class="button-motion button-motion-subtle rounded-full px-2 py-2 text-xs hover:bg-gray-100 hover:text-primary lg:px-3 lg:text-sm">Contact</button>
            </div>

        </div>

    </nav>

    <!-- Mobile Menu -->
    <Transition name="slide-down">
        <div v-if="isOpen" id="mobile-menu"
            ref="mobileMenu"
            class="md:hidden fixed left-4 right-4 top-[4.75rem] z-[60] mx-auto flex w-56 flex-col items-center rounded-3xl border border-white/40 bg-white/40 px-4 py-3 shadow-lg shadow-gray-900/10 backdrop-blur-xl">
            <button @click="handleClick('about')"
                class="button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary">
                About
            </button>
            <button @click="handleClick('skills')"
                class="button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary">
                Skills
            </button>
            <button @click="handleClick('projects')"
                class="button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary">
                Projects
            </button>
            <button @click="handleClick('product')"
                class="button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary">
                Product
            </button>
            <button @click="handleClick('contact')"
                class="button-motion button-motion-subtle w-full rounded-full py-3 text-center hover:bg-white/40 hover:text-primary">
                Contact
            </button>
        </div>
    </Transition>

</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const isOpen = ref(false)
const isCompact = ref(false)
const navbar = ref(null)
const mobileMenu = ref(null)
let lastScrollY = 0

const handleScroll = () => {
    const currentScrollY = window.scrollY

    if (
        Math.abs(currentScrollY - lastScrollY) > 4
        && window.matchMedia('(max-width: 767px)').matches
    ) {
        isOpen.value = false
    }

    if (currentScrollY <= 80) {
        isCompact.value = false
    } else if (currentScrollY > lastScrollY + 4) {
        isCompact.value = true
        isOpen.value = false
    } else if (currentScrollY < lastScrollY - 4) {
        isCompact.value = false
    }

    lastScrollY = currentScrollY
}

onMounted(() => {
    lastScrollY = window.scrollY
    isCompact.value = lastScrollY > 80
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('pointerdown', handleOutsidePointerDown)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    document.removeEventListener('pointerdown', handleOutsidePointerDown)
})

const handleOutsidePointerDown = (event) => {
    if (
        isOpen.value
        && !navbar.value?.contains(event.target)
        && !mobileMenu.value?.contains(event.target)
    ) {
        isOpen.value = false
    }
}

const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth'
    })
}

const handleLogoClick = () => {
    if (window.matchMedia('(max-width: 767px)').matches) {
        isOpen.value = !isOpen.value
        return
    }

    if (isCompact.value && window.matchMedia('(min-width: 768px)').matches) {
        isCompact.value = false
        return
    }

    scrollToSection('home')
}

const handleClick = (id) => {
    scrollToSection(id)
    isOpen.value = false
}
</script>

<style>
.slide-down-enter-active,
.slide-down-leave-active {
    transition: all 0.3s ease;
}

.slide-down-enter-from {
    opacity: 0;
    transform: translateY(-20px);
}

.slide-down-leave-to {
    opacity: 0;
    transform: translateY(-20px);
}
</style>
