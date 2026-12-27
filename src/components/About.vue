<template>
    <section id="about" class="py-20 bg-whiteSmoke">
        <div class="max-w-4xl mx-auto px-6 text-center">
            <h3 class="text-3xl font-bold mb-6">About Me</h3>
            <div class="space-y-5 text-gray-600 leading-relaxed text-xl">
                <p>
                    I am Riyu Rahmat Pratama, a Project Leader and Data Analyst in the
                    <a href="https://primadoc.id/" target="_blank" rel="nofollow noopener noreferrer">PrimaDoc</a>
                    division at <em>PT Karya Prima Putera Perkasa</em>. I focus on cross-functional team coordination,
                    on-site
                    progress tracking, and structured data and document management so project deliverables remain
                    accurate and on schedule.
                </p>
                <p>
                    Day to day, I clean, reconcile, and analyze client datasets in Excel—relying on lookup functions
                    and structured reporting—while automating file workflows with Python
                    (<code>pandas</code>, <code>numpy</code>, <code>openpyxl</code>) and PowerShell. Alongside digital
                    records, I maintain organized <em>softcopy</em> and <em>hardcopy</em> archives that support fast
                    retrieval and immediate gap detection.
                </p>
                <p>
                    Starting my career in physical document digitization built a disciplined eye for data integrity,
                    quality control, and operational clarity. Feel free to review my CV for a full breakdown of my
                    experience, or reach out using the contact details provided below.
                </p>
            </div>
            <div class="btn-contact mt-5 grid grid-cols-2">
                <div class="relative inline-block">
                    <button @click="showCv = true"
                        class="inline-block bg-primary text-white px-6 py-3 rounded-xl shadow hover:bg-primaryHover">
                        See My CV
                    </button>
                </div>
                <div>
                    <button @click="scrollToSection('contact')"
                        class="inline-block bg-primary text-white px-6 py-3 rounded-xl shadow hover:bg-primaryHover">
                        Contact Me
                    </button>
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
                    class="rounded px-3 py-1 text-gray-700 hover:bg-gray-100">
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