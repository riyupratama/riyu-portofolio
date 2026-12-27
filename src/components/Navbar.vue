<template>
    <nav
        class="fixed top-0 w-full bg-white shadow z-50 transition-transform duration-300"
        :class="{ '-translate-y-full': isHidden && !isOpen }">
        <div class="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

            <!-- Logo / Name -->
            <a @click="scrollToSection('home')"
                class="font-normal text-lg hover:text-primary cursor-pointer flex items-center gap-3">
                <img src="/favicon/favicon-32x32.png">
                <span>Riyu R Pratama</span>
            </a>

            <!-- Desktop Menu -->
            <div class="space-x-6 hidden md:flex">
                <button @click="scrollToSection('about')" class="hover:text-primary">About</button>
                <button @click="scrollToSection('skills')" class="hover:text-primary">Skills</button>
                <button @click="scrollToSection('projects')" class="hover:text-primary">Projects</button>
                <button @click="scrollToSection('product')" class="hover:text-primary">Product</button>
                <button @click="scrollToSection('contact')" class="hover:text-primary">Contact</button>
            </div>

        </div>

        <!-- Mobile Menu -->
        <Transition name="slide-down">
            <div v-if="isOpen" class="md:hidden border-t px-6 py-4 h-screen
           flex flex-col items-center space-y-7 bg-white">
                <button @click="handleClick('about')" class="w-full py-3 text-2xl text-center hover:text-primary">
                    About
                </button>
                <button @click="handleClick('skills')" class="w-full py-3 text-2xl text-center hover:text-primary">
                    Skills
                </button>
                <button @click="handleClick('projects')" class="w-full py-3 text-2xl text-center hover:text-primary">
                    Projects
                </button>
                <button @click="handleClick('product')" class="w-full py-3 text-2xl text-center hover:text-primary">
                    Product
                </button>
                <button @click="handleClick('contact')" class="w-full py-3 text-2xl text-center hover:text-primary">
                    Contact
                </button>
            </div>
        </Transition>

    </nav>

    <!-- Hamburger Button (Mobile) -->
    <button
        class="md:hidden fixed bottom-6 right-6 z-[60] rounded-full bg-white p-4 shadow-lg focus:outline-none"
        :aria-label="isOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="isOpen"
        @click="isOpen = !isOpen">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" :d="isOpen
                ? 'M6 18L18 6M6 6l12 12'
                : 'M4 6h16M4 12h16M4 18h16'" />
        </svg>
    </button>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const isOpen = ref(false)
const isHidden = ref(false)
let lastScrollY = 0

const handleScroll = () => {
    const currentScrollY = window.scrollY

    if (currentScrollY <= 80) {
        isHidden.value = false
    } else if (currentScrollY > lastScrollY + 4) {
        isHidden.value = true
    } else if (currentScrollY < lastScrollY - 4) {
        isHidden.value = false
    }

    lastScrollY = currentScrollY
}

onMounted(() => {
    lastScrollY = window.scrollY
    window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})

const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth'
    })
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
