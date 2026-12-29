<template>
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <button v-for="(screenshot, index) in screenshots" :key="screenshot.title"
            @click="emit('open-screenshot', screenshot)"
            :aria-label="`View project: ${screenshot.title}`"
            class="button-motion button-motion-subtle group cursor-pointer rounded-2xl border border-gray-200/80 bg-white p-3 text-left shadow-sm sm:p-4">
            <div class="relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-[#f4f7f6] sm:h-48">
                <img :src="screenshot.src" :alt="screenshot.title" width="360" height="640"
                    loading="lazy" decoding="async"
                    class="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]" />
                <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-gray-500">
                    {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span aria-hidden="true"
                    class="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"
                            d="M15 3h6v6m-.75-5.25L12 12m6-2v7.25A1.75 1.75 0 0 1 16.25 19h-9.5A1.75 1.75 0 0 1 5 17.25v-9.5A1.75 1.75 0 0 1 6.75 6H14" />
                    </svg>
                </span>
            </div>
            <div class="px-1 pb-1 pt-4">
                <p class="text-[10px] font-bold tracking-[0.14em] text-primary">{{ screenshot.category }}</p>
                <h3 class="mt-1 text-base font-semibold leading-6 text-gray-900 transition-colors group-hover:text-primary">
                    {{ screenshot.title }}
                </h3>
                <p class="mt-2 line-clamp-2 text-sm leading-5 text-gray-600">{{ screenshot.desc }}</p>
            </div>
        </button>
    </div>
</template>

<script setup>
defineProps({
    screenshots: {
        type: Array,
        required: true,
    },
})

const emit = defineEmits(['open-screenshot'])
</script>
