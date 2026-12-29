<template>
    <section id="projects" class="projects-section py-20 bg-whiteSmoke">
        <div class="projects-container max-w-6xl mx-auto px-6">
            <header class="projects-heading">
                <p class="projects-eyebrow">Selected Work</p>
                <h3 class="projects-title">Projects</h3>
                <p class="projects-subtitle">Here are some of my best projects:</p>
            </header>

            <div class="projects-grid">
                <article v-for="project in projects" :key="project.id" class="project-card">
                    <div class="project-card-meta">
                        <span class="project-index">PROJECT {{ String(project.id).padStart(2, '0') }}</span>
                        <span class="project-category">{{ project.category }}</span>
                    </div>
                    <h4 class="project-title">{{ project.title }}</h4>
                    <p class="project-description">{{ project.desc }}</p>
                </article>
            </div>

            <section class="handled-section" aria-labelledby="handled-projects-title">
                <header class="handled-header">
                    <div>
                        <p class="projects-eyebrow">More Experience</p>
                        <h4 id="handled-projects-title" class="handled-title">Other Projects I’ve Worked On</h4>
                    </div>
                </header>
                <ul class="project-slider" aria-label="Other project organizations" tabindex="0">
                    <li v-for="project in handledProjects" :key="project.name" class="handled-project-item">
                        <article class="handled-project-card">
                            <img :src="project.image" :alt="`${project.name} logo`">
                            <p>{{ project.name }}</p>
                        </article>
                    </li>
                </ul>
            </section>
        </div>
    </section>
</template>


<script setup>
import supremeEnergyImg from '@/assets/img/project-handle 1.jpeg'
import sefasImg from '@/assets/img/project-handle 2.jpeg'
import nsheImg from '@/assets/img/project-handle 3.jpeg'
import batubaraBelsImg from '@/assets/img/project-handle 4.jpeg'
import guerlainImg from '@/assets/img/project-handle 5.jpeg'
import exortDigitalImg from '@/assets/img/project-handle 6.jpeg'
import kemenagImg from '@/assets/img/project-handle 7.jpeg'

const projects = [
    { id: 1, category: 'Document Control', title: 'PT Shell Indonesia', desc: 'Responsible for managing all site licensing documents, including both archived and newly created records, as well as handling incoming and outgoing letters. PT Shell Indonesia was acquired by Sefas and is now known as PT ISLA ENERGY INDONESIA.' },
    { id: 2, category: 'Application Support', title: 'PT North Sumatera Hydro Energy', desc: 'Provide guidance to clients on how to use the company’s applications, perform application testing to ensure stable performance, and assist in identifying and resolving application bugs.Dashboard admin responsive.' },
    { id: 3, category: 'Project Coordination', title: 'RSUD Ciawi', desc: 'Manage team workflows for media conversion projects, monitor field conditions, and track team performance to ensure all targets are met successfully.' }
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

</script>

<style scoped>
.projects-section {
    padding-block: 3rem;
}

.projects-container {
    padding-inline: 1rem;
}

.projects-heading {
    margin-bottom: 2rem;
}

.projects-eyebrow {
    margin-bottom: 0.5rem;
    color: #117a65;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

.projects-title {
    color: #111827;
    font-size: 1.75rem;
    font-weight: 700;
    line-height: 1.2;
}

.projects-subtitle {
    margin-top: 0.65rem;
    color: #4b5563;
    font-size: 0.95rem;
    line-height: 1.6;
}

.projects-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
}

.project-card {
    min-height: 100%;
    padding: 1.25rem;
    border: 1px solid #e5e7eb;
    border-radius: 1rem;
    background: #fff;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    transition:
        border-color 180ms ease,
        box-shadow 180ms ease,
        transform 180ms ease;
}

.project-card:hover {
    transform: translateY(-4px);
    border-color: #a7ded3;
    box-shadow: 0 14px 28px rgba(15, 23, 42, 0.09);
}

.project-card-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.project-index {
    color: #117a65;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.1em;
}

.project-category {
    padding: 0.3rem 0.65rem;
    border-radius: 999px;
    background: #e8f5f2;
    color: #117a65;
    font-size: 0.7rem;
    font-weight: 600;
}

.project-title {
    color: #111827;
    font-size: 1.125rem;
    font-weight: 700;
    line-height: 1.4;
}

.project-description {
    margin-top: 0.75rem;
    color: #4b5563;
    font-size: 0.9rem;
    line-height: 1.7;
}

.handled-section {
    margin-top: 3.5rem;
}

.handled-header {
    margin-bottom: 1rem;
}

.handled-title {
    color: #111827;
    font-size: 1.35rem;
    font-weight: 700;
    line-height: 1.3;
}

.project-slider {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    margin: 0;
    padding: 0.25rem 0.15rem 1rem;
    list-style: none;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    scrollbar-color: #cbd5e1 transparent;
    scrollbar-width: thin;
}

.handled-project-item {
    flex: 0 0 82%;
    min-width: 0;
    scroll-snap-align: start;
}

.handled-project-card {
    display: flex;
    min-height: 13rem;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    padding: 1.25rem;
    border: 1px solid #e5e7eb;
    border-radius: 1rem;
    background: #fff;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
    transition:
        border-color 180ms ease,
        box-shadow 180ms ease,
        transform 180ms ease;
}

.handled-project-card:hover {
    transform: translateY(-3px);
    border-color: #a7ded3;
    box-shadow: 0 12px 24px rgba(15, 23, 42, 0.08);
}

.handled-project-card img {
    width: 100%;
    height: 7rem;
    object-fit: contain;
}

.handled-project-card p {
    color: #374151;
    font-size: 0.9rem;
    font-weight: 600;
    text-align: center;
}

@media (min-width: 640px) {
    .projects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.25rem;
    }

    .project-card {
        padding: 1.5rem;
    }

    .handled-project-item {
        flex-basis: 46%;
    }
}

@media (min-width: 768px) {
    .projects-section {
        padding-block: 5rem;
    }

    .projects-container {
        padding-inline: 1.5rem;
    }

    .projects-heading {
        margin-bottom: 2.5rem;
    }

    .projects-eyebrow {
        font-size: 0.75rem;
    }

    .projects-title {
        font-size: 2.25rem;
    }

    .projects-subtitle {
        font-size: 1.05rem;
    }

    .project-card {
        min-height: 16rem;
        padding: 1.75rem;
    }

    .project-title {
        font-size: 1.25rem;
    }

    .project-description {
        font-size: 0.95rem;
    }

    .handled-section {
        margin-top: 4rem;
    }

    .handled-title {
        font-size: 1.5rem;
    }

    .handled-project-item {
        flex-basis: 31%;
    }
}

@media (min-width: 1024px) {
    .projects-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1.5rem;
    }

    .handled-project-item {
        flex-basis: 23%;
    }
}

@media (prefers-reduced-motion: reduce) {
    .project-card,
    .handled-project-card {
        transition: none;
    }
}
</style>