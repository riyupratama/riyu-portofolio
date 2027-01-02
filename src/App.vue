<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import SelectedWork from './components/SelectedWork.vue'
import Projects from './components/Projects.vue'
import Skills from './components/Skills.vue'
import About from './components/About.vue'
import Product from './components/Product.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import PreviewDialog from './components/PreviewDialog.vue'
import cvUrl from '@/assets/items/CV - Riyu Rahmat Pratama.pdf'

const cv = ref(null)

function goToSection(target, behavior = 'auto') {
  // Preserve the keyboard tab order of a native anchor jump.
  target.tabIndex = -1
  target.focus({ preventScroll: true })
  target.scrollIntoView({ behavior, block: 'start' })
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
}

function followSectionLink(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey) return
  const link = event.target.closest('a[href^="#"]:not([target]):not([download])')
  if (!link) return
  const target = document.getElementById(link.hash.slice(1))
  if (!target) return
  event.preventDefault()
  goToSection(target)
}

let observer
onMounted(() => {
  // Old bookmarks still land on the right section.
  const target = location.hash ? document.getElementById(location.hash.slice(1)) : null
  if (target?.matches('#home, #intro, main > section')) goToSection(target, 'instant')

  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('in-view')
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('main :is(.reveal, [data-animate])').forEach(el => observer.observe(el))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="page" id="home" @click="followSectionLink">
    <a class="skip-link" href="#intro">Skip to content</a>
    <Navbar />
    <main id="intro">
      <Hero @open-cv="cv.open()" />
      <SelectedWork />
      <Projects />
      <Skills />
      <About @open-cv="cv.open()" />
      <Product />
      <Contact />
    </main>
    <Footer />
    <PreviewDialog ref="cv" title="Riyu Rahmat Pratama · CV">
      <template #actions><a :href="cvUrl" download class="link">Download PDF</a></template>
      <iframe :src="cvUrl" title="CV of Riyu Rahmat Pratama" class="h-[75dvh] w-full" />
    </PreviewDialog>
  </div>
</template>
