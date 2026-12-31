<script setup>
import Arrow from './Arrow.vue'
import profileFallback from '@/assets/img/foto-profile.jpeg'
import profile504 from '@/assets/img/foto-profile-504.webp'
import profile640 from '@/assets/img/foto-profile-640.webp'
import profile800 from '@/assets/img/foto-profile-800.webp'

defineEmits(['open-cv'])
</script>

<template>
  <section class="hero" aria-labelledby="headline">
    <div>
      <p class="role label">Data Analyst &amp; Project Leader</p>
      <h1 id="headline">I turn messy data<br>into <em>clear reports.</em></h1>
      <p class="intro">
        Hi, I’m Riyu. I clean data, automate reports and track project progress
        with Excel, Python and PowerShell.
      </p>
      <div class="enter mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-8 md:gap-x-8">
        <a href="#work" class="action">View my work <Arrow down /></a>
        <button class="link" @click="$emit('open-cv')">View CV <Arrow /></button>
      </div>
    </div>

    <figure>
      <picture>
        <source type="image/webp"
          :srcset="profile504 + ' 504w, ' + profile640 + ' 640w, ' + profile800 + ' 800w'"
          sizes="(max-width: 767px) 28vw, (max-width: 1372px) 29vw, 400px">
        <img :src="profileFallback" alt="Riyu Rahmat Pratama" width="853" height="853"
          fetchpriority="high" class="w-full rounded-2xl">
      </picture>
      <figcaption class="enter">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"
          stroke="var(--green)" stroke-width="1.9">
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.7" />
        </svg>
        <span>Based in <strong>Jakarta, Indonesia</strong></span>
      </figcaption>
    </figure>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 60% 34%;
  gap: 3.5%;
  align-items: center;
  padding-block: clamp(3rem, 5vw, 4.5rem) clamp(3rem, 4.4vw, 4rem);
}
.role { display: flex; align-items: center; gap: .75rem; }
.role::before { content: ''; width: 1.8rem; height: 2px; background: currentColor; }
h1 {
  font-size: min(5.8vw, 5.25rem);
  line-height: 1.07;
  letter-spacing: -.055em;
  word-spacing: .03em;
  margin: 1.5rem 0 1.25rem;
}
em {
  color: var(--green);
  font: italic 1.07em/.95 Georgia, 'Times New Roman', serif;
  letter-spacing: -.042em;
}
.intro { font-size: clamp(1rem, 1.32vw, 1.15rem); line-height: 1.65; max-width: 31em; }
picture { display: block; position: relative; isolation: isolate; }
picture::before, picture::after { content: ''; position: absolute; z-index: -1; }
picture::before {
  right: -8%; top: -7%; width: 51%; height: 69%;
  background: radial-gradient(#81ae9d 1.2px, transparent 1.4px) 0 0 / 13px 13px;
}
picture::after {
  bottom: -.8rem; left: -.8rem; width: 32%; height: 32%;
  border: solid #61a793;
  border-width: 0 0 1px 1px;
  border-radius: 0 0 0 1.6rem;
}
figcaption {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .45rem;
  margin-top: 1.4rem;
  color: var(--muted);
  font-size: .875rem;
  animation-delay: 100ms;
}
strong { color: var(--ink); font-weight: 700; }
@media (max-width: 767px) {
  .hero { display: flex; flex-direction: column-reverse; align-items: start; gap: 1.75rem; padding: 2rem 0 2.5rem; }
  figure { display: flex; align-items: center; gap: clamp(1.3rem, 8vw, 3rem); margin-left: 5px; }
  picture { width: min(28vw, 9rem); flex: none; }
  picture::before { right: -17%; background-size: 9px 9px; }
  picture::after { bottom: -6px; left: -6px; border-radius: 0 0 0 1.25rem; }
  figcaption { margin-top: 0; font-size: .8rem; align-items: start; }
  figcaption svg { margin-top: .1rem; }
  strong { display: block; }
  .role { gap: .5rem; }
  .role::before { width: 1.2rem; }
  h1 { font-size: 10.75vw; margin: 1rem 0; }
  .intro { font-size: 1rem; }
}
</style>
