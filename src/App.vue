<template>
  <div class="min-h-screen bg-whiteSmoke text-gray-800">
    <CursorFollower />
    <Navbar />
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Product />
      <DummyProjects />
      <Contact />
    </main>
    <Footer />
  </div>
</template>


<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import DummyProjects from './components/DummyProjects.vue'
import Skills from './components/Skills.vue'
import Product from './components/Product.vue'
import CursorFollower from './components/CursorFollower.vue'
</script>