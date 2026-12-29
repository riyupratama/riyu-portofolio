<template>
    <section id="about" class="bg-whiteSmoke py-16 md:mt-12 md:py-20">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <div
                class="grid overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl lg:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.5fr)]">
                <div
                    class="relative isolate flex flex-col justify-between overflow-hidden bg-[#117a65] p-6 sm:p-8 md:flex-row md:items-center md:gap-6 lg:flex-col lg:items-start lg:gap-12">
                    <div aria-hidden="true"
                        class="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl"></div>
                    <div class="relative z-10">
                        <p
                            class="mb-4 inline-flex rounded-full border border-white/30 bg-[#0f6655] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                            Who I am
                        </p>
                        <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">About Me</h2>
                    </div>
                    <div class="relative z-10 mt-6 flex flex-wrap gap-3 md:mt-0 lg:mt-10">
                        <button @click="showCv = true"
                            class="button-motion button-motion-prominent inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 font-semibold text-[#117a65] shadow hover:bg-gray-100">
                            See My CV
                        </button>
                        <button @click="scrollToSection('contact')"
                            class="button-motion button-motion-prominent inline-flex items-center justify-center rounded-xl border border-white/40 bg-[#0f6655] px-5 py-3 font-semibold text-white hover:bg-[#0b5547]">
                            Contact Me
                        </button>
                    </div>
                </div>

                <div class="space-y-5 px-6 py-8 text-base leading-relaxed text-gray-600 sm:px-8 md:px-10 md:py-10">
                    <p>
                        I am Riyu Rahmat Pratama, a Project Leader and Data Analyst in the
                        <a href="https://primadoc.id/" target="_blank" rel="nofollow noopener noreferrer"
                            class="font-semibold text-[#117a65] underline underline-offset-2">PrimaDoc</a>
                        division at <em>PT Karya Prima Putera Perkasa</em>. I focus on cross-functional team coordination,
                        on-site progress tracking, and structured data and document management so project deliverables
                        remain accurate and on schedule.
                    </p>
                    <p class="border-t border-gray-100 pt-5">
                        Day to day, I clean, reconcile, and analyze client datasets in Excel—relying on lookup functions
                        and structured reporting—while automating file workflows with Python
                        (<code class="rounded bg-[#e8f5f2] px-1 font-mono text-sm text-[#117a65]">pandas</code>,
                        <code class="rounded bg-[#e8f5f2] px-1 font-mono text-sm text-[#117a65]">numpy</code>,
                        <code class="rounded bg-[#e8f5f2] px-1 font-mono text-sm text-[#117a65]">openpyxl</code>) and
                        PowerShell. Alongside digital records, I maintain organized <em>softcopy</em> and
                        <em>hardcopy</em> archives that support fast retrieval and immediate gap detection.
                    </p>
                    <p class="border-t border-gray-100 pt-5">
                        Starting my career in physical document digitization built a disciplined eye for data integrity,
                        quality control, and operational clarity. Feel free to review my CV for a full breakdown of my
                        experience, or reach out using the contact details provided below.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <div v-if="showCv" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        @click.self="showCv = false" @keydown.esc="showCv = false" role="dialog" aria-modal="true"
        aria-label="CV Riyu Rahmat Pratama">
        <div class="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
            <div class="flex items-center justify-between border-b px-4 py-3">
                <h4 class="font-semibold">My CV</h4>
                <button @click="showCv = false" aria-label="Close CV"
                    class="button-motion button-motion-subtle rounded px-3 py-1 text-gray-700 hover:bg-gray-100">
                    Close
                </button>
            </div>
            <iframe :src="cvUrl" title="CV Riyu Rahmat Pratama" class="min-h-0 flex-1 w-full"></iframe>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import cvUrl from '@/assets/items/CV - Riyu Rahmat Pratama.pdf'

const showCv = ref(false)

const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth'
    })
}
</script>