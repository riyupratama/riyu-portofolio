<template>
    <section id="home"
        class="pt-28 min-h-screen flex items-center bg-whiteSmoke md:pt-24 md:min-h-[55vh] xl:pt-28 xl:min-h-screen">
        <div class="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
            <div class="order-2 md:order-1">
                <h1 class="text-4xl md:text-5xl font-bold mb-4">
                    Hi, I'm <span class="text-primary font-bold">Riyu</span>
                </h1>
                <p class="text-xl leading-8 mb-6">
                    A Data Analyst who uses Excel, PowerShell, and Python to process and
                    analyze
                    data more quickly and accurately. I also work on front-end and back-end development.
                    <br class="mt-3 pt-3">Want to know more about me?
                </p>
                <button @click="scrollToSection('about')"
                    class="button-motion button-motion-prominent inline-block rounded-xl bg-primary px-6 py-3 text-white shadow hover:bg-primaryHover">
                    Get to Know Me
                </button>
            </div>
            <div class="order-1 md:order-2 flex justify-center">
                <picture>
                    <source type="image/webp"
                        :srcset="`${profileImg400} 400w, ${profileImg504} 504w, ${profileImg640} 640w, ${profileImg800} 800w`"
                        sizes="(min-width: 768px) 404px, 288px">
                    <img :src="profileFallback" alt="Portrait of Riyu Rahmat Pratama" width="853" height="853"
                        fetchpriority="high" loading="eager"
                        class="h-[18rem] w-[18rem] rounded-full object-cover md:h-[25.25rem] md:w-[25.25rem] md:rounded-3xl">
                </picture>
            </div>
        </div>
    </section>
</template>

<script setup>
import profileFallback from '@/assets/img/foto-profile.jpeg'
import profileImg400 from '@/assets/img/foto-profile-400.webp'
import profileImg504 from '@/assets/img/foto-profile-504.webp'
import profileImg640 from '@/assets/img/foto-profile-640.webp'
import profileImg800 from '@/assets/img/foto-profile-800.webp'

const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth'
    })
}
</script>