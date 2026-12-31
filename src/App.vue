<script setup>
import { ref } from 'vue'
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
</script>

<template>
  <div class="page" id="home">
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
