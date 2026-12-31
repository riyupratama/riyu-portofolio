<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import supremeEnergyImg from '@/assets/img/project-handle 1.jpeg'
import sefasImg from '@/assets/img/project-handle 2.jpeg'
import nsheImg from '@/assets/img/project-handle 3.jpeg'
import batubaraBelsImg from '@/assets/img/project-handle 4.jpeg'
import guerlainImg from '@/assets/img/project-handle 5.jpeg'
import exortDigitalImg from '@/assets/img/project-handle 6.jpeg'
import kemenagImg from '@/assets/img/project-handle 7.jpeg'

const projects = [
  {
    category: 'Document control',
    title: 'PT Shell Indonesia',
    desc: 'Managed new and archived site permits and tracked incoming and outgoing correspondence.',
  },
  {
    category: 'Application support',
    title: 'PT North Sumatera Hydro Energy',
    desc: 'Guided clients through the application, tested features and helped identify and resolve bugs.',
  },
  {
    category: 'Project coordination',
    title: 'RSUD Ciawi',
    desc: 'Coordinated the media conversion team on site and monitored daily progress against project targets.',
  },
]

const handledProjects = [
  { name: 'Supreme Energy', image: supremeEnergyImg },
  { name: 'Sefas', image: sefasImg },
  { name: 'North Sumatera Hydro Energy', image: nsheImg },
  { name: 'Law Office Batubara & Bels', image: batubaraBelsImg },
  { name: 'Guerlain', image: guerlainImg },
  { name: 'Exort Digital', image: exortDigitalImg },
  { name: 'Kementerian Agama', image: kemenagImg },
]

// Avoid fetching the entire logo strip on first paint, even on fast connections.
const logos = ref(null)
const showLogos = ref(false)
let observer
onMounted(() => {
  if (!('IntersectionObserver' in window)) {
    showLogos.value = true
    return
  }
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      showLogos.value = true
      observer.disconnect()
    }
  }, { rootMargin: '250px' })
  observer.observe(logos.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section class="section" id="projects">
    <h2>Project experience</h2>
    <article v-for="project in projects" :key="project.title"
      class="reveal grid items-baseline gap-2 border-b border-[var(--line)] py-6 first-of-type:pt-0 md:grid-cols-[1fr_1.4fr_2fr] md:gap-8">
      <span class="label">{{ project.category }}</span>
      <h3 class="text-xl">{{ project.title }}</h3>
      <p>{{ project.desc }}</p>
    </article>
    <h3 class="mb-5 mt-8 text-lg">Other organizations I’ve worked with</h3>
    <ul ref="logos" class="flex flex-wrap justify-center gap-3">
      <li v-for="project in handledProjects" :key="project.name"
        class="flex h-24 min-w-0 basis-[29%] items-center justify-center rounded-xl bg-white p-2 sm:basis-[21%] lg:flex-1">
        <span v-if="!showLogos" class="text-center text-xs">{{ project.name }}</span>
        <img v-else :src="project.image" :alt="project.name" :title="project.name" loading="lazy"
          decoding="async" width="140" height="80" class="h-full w-full object-contain">
      </li>
    </ul>
  </section>
</template>
