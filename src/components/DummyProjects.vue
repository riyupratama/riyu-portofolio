<template>
    <section id="dummy-projects" class="bg-white px-4 py-16 sm:px-6 md:py-20">
        <div class="mx-auto max-w-6xl">
            <header class="mx-auto mb-10 max-w-2xl text-center md:mb-12">
                <p
                    class="mb-3 inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    Selected work
                </p>
                <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    Excel Project Samples
                </h2>
                <p class="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
                    A few examples of data cleanup, structuring, and analysis—open any sample for a closer look.
                </p>
            </header>

            <ProductScreenshots :screenshots="screenshots" @open-screenshot="openScreenshot" />
        </div>

        <!-- Modal -->
        <Teleport to="body">
            <div v-if="selectedScreenshot" @click.self="closeScreenshot"
                class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <div class="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
                    <button @click="closeScreenshot"
                        class="button-motion button-motion-subtle absolute top-4 right-4 z-10 rounded-full bg-white p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <div class="min-h-0 flex-1 overflow-y-auto bg-gray-50 p-3 sm:p-6">
                        <img :src="selectedScreenshot.fullSrc" :alt="selectedScreenshot.title" width="720"
                            height="1280" loading="eager" decoding="async"
                            class="mx-auto h-auto max-w-full rounded-lg" />
                    </div>
                    <div class="border-t border-gray-100 px-5 py-4 text-left sm:px-6">
                        <h3 class="mb-1 text-lg font-bold text-gray-900 sm:text-xl">{{ selectedScreenshot.title }}</h3>
                        <p class="text-sm leading-6 text-gray-600 sm:text-base">{{ selectedScreenshot.desc }}</p>
                    </div>
                </div>
            </div>
        </Teleport>
    </section>
</template>

<script setup>
import { ref } from 'vue'
import ProductScreenshots from '@/components/ProductScreenshots.vue'
import screenshot1Card from '@/assets/img/project-1-card.webp'
import screenshot1Full from '@/assets/img/project-1-full.webp'
import screenshot2Card from '@/assets/img/project-2-card.webp'
import screenshot2Full from '@/assets/img/project-2-full.webp'
import screenshot3Card from '@/assets/img/project-3-card.webp'
import screenshot3Full from '@/assets/img/project-3-full.webp'

const selectedScreenshot = ref(null)

const screenshots = [
    {
        category: 'DATA CLEANUP',
        title: 'Data Migration & Validation',
        desc: 'Migrated unstructured data from MS Word into Excel, cleaned formatting errors, and eliminated duplicate entries to ensure 100% data integrity.',
        src: screenshot1Card,
        fullSrc: screenshot1Full,
    },
    {
        category: 'DATA STRUCTURING',
        title: 'Data Parsing & Advanced Structuring',
        desc: 'Successfully separated complex, comma-delimited raw data from a single column into multiple dedicated columns, significantly improving data readability.',
        src: screenshot2Card,
        fullSrc: screenshot2Full,
    },
    {
        category: 'DATA ANALYSIS',
        title: 'Data Summarization via Pivot Tables',
        desc: 'Transformed extensive, unorganized raw datasets into concise, interactive Pivot Tables to enable efficient analysis and data-driven insights.',
        src: screenshot3Card,
        fullSrc: screenshot3Full,
    },
]

const openScreenshot = (screenshot) => {
    selectedScreenshot.value = screenshot
}

const closeScreenshot = () => {
    selectedScreenshot.value = null
}
</script>