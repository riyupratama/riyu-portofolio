<template>
    <section id="skills" class="skills-section py-20 bg-whiteSmoke">
        <div class="skills-container max-w-6xl mx-auto px-6">
            <p class="skills-eyebrow mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Skills &amp; Tools</p>
            <h2 class="skills-heading mb-10 text-3xl font-bold md:text-4xl">Core Capabilities</h2>

            <div class="skills-layout">
                <div
                    role="tablist"
                    aria-label="Skill categories"
                    class="skill-tabs"
                >
                    <button
                        v-for="category in categories"
                        :key="category"
                        type="button"
                        role="tab"
                        :aria-selected="selectedCategory === category"
                        @click="selectedCategory = category"
                        :class="['skill-tab', 'button-motion', 'button-motion-subtle', selectedCategory === category && 'is-active']"
                    >
                        {{ category }}
                    </button>
                </div>

                <TransitionGroup name="skill" tag="div" class="skills-list" role="tabpanel">
                    <div
                        v-for="skill in visibleSkills"
                        :key="skill.name"
                        class="skill-item inline-flex items-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm"
                    >
                        <FontAwesomeIcon :icon="skill.icon" class="skill-icon shrink-0" />
                        <span>{{ skill.name }}</span>
                    </div>
                </TransitionGroup>
            </div>
        </div>
    </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
    faChartBar,
    faChartPie,
    faCode,
    faDatabase,
    faFile,
    faFileLines,
    faFilter,
    faFolderOpen,
    faTerminal,
    faWandMagicSparkles,
} from '@fortawesome/free-solid-svg-icons'
import { faBootstrap, faGitAlt, faGithub, faJs, faLaravel, faPython, faVuejs } from '@fortawesome/free-brands-svg-icons'

const categories = ['All', 'Analyze', 'Visualize', 'Automate', 'Development']
const selectedCategory = ref('All')

const skills = [
    { name: 'Python', icon: faPython, categories: ['Analyze', 'Automate'] },
    { name: 'SQL', icon: faDatabase, categories: ['Analyze'] },
    { name: 'Excel', icon: faFileLines, categories: ['Analyze', 'Visualize'] },
    { name: 'Power Query', icon: faFilter, categories: ['Analyze'] },
    { name: 'Pandas', icon: faPython, categories: ['Analyze'] },
    { name: 'Looker Studio', icon: faChartPie, categories: ['Visualize'] },
    { name: 'Power BI', icon: faChartBar, categories: ['Visualize'] },
    { name: 'Google Sheets', icon: faFileLines, categories: ['Analyze'] },
    { name: 'MySQL', icon: faDatabase, categories: ['Analyze'] },
    { name: 'Git', icon: faGitAlt, categories: ['Development'] },
    { name: 'GitHub', icon: faGithub, categories: ['Development'] },
    { name: 'Document Control', icon: faFile, categories: ['Analyze'] },
    { name: 'Project Management', icon: faFolderOpen, categories: ['Analyze'] },
    { name: 'Vue.js', icon: faVuejs, categories: ['Development'] },
    { name: 'Tailwind CSS', icon: faCode, categories: ['Development'] },
    { name: 'Bootstrap', icon: faBootstrap, categories: ['Development'] },
    { name: 'Laravel', icon: faLaravel, categories: ['Development'] },
    { name: 'JavaScript', icon: faJs, categories: ['Development'] },
    { name: 'PowerShell', icon: faTerminal, categories: ['Automate'] },
    { name: 'Prompt Engineering', icon: faWandMagicSparkles, categories: ['Automate'] },
]

const visibleSkills = computed(() =>
    selectedCategory.value === 'All'
        ? skills
        : skills.filter((skill) => skill.categories.includes(selectedCategory.value))
)
</script>

<style scoped>
.skills-section {
    padding-block: 2rem;
}

.skills-container {
    padding-inline: 1rem;
}

.skills-eyebrow {
    margin-bottom: 0.5rem;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.14em;
}

.skills-heading {
    margin-bottom: 0.75rem;
    color: #111827;
    font-size: 1.875rem;
    line-height: 1.2;
}

@media (min-width: 640px) {
    .skills-heading {
        font-size: 2.25rem;
        line-height: 1.25;
    }
}

.skills-layout {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 0;
}

.skill-tabs {
    display: flex;
    align-items: stretch;
    overflow-x: auto;
    border-bottom: 1px solid #d1d5db;
    scrollbar-width: none;
}

.skill-tabs::-webkit-scrollbar {
    display: none;
}

.skill-tab {
    flex: 1 0 auto;
    padding: 0.65rem 0.35rem;
    border-bottom: 2px solid transparent;
    color: #4b5563;
    font-size: 0.8rem;
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
    transition: color 180ms ease, border-color 180ms ease;
}

.skill-tab:hover,
.skill-tab.is-active {
    color: #0f6655;
}

.skill-tab.is-active {
    border-bottom-color: #0f6655;
}

.skills-list {
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: 0.5rem;
    min-width: 0;
}

.skill-item {
    gap: 0.35rem;
    padding: 0.35rem 0.5rem;
    border-radius: 0.5rem;
    font-size: 0.8rem;
    transition:
        color 180ms ease,
        border-color 180ms ease,
        box-shadow 180ms ease,
        transform 180ms ease;
}

.skill-item:hover {
    color: #0f6655;
    border-color: #0f6655;
    box-shadow: 0 0.5rem 1rem rgba(22, 160, 133, 0.16);
    transform: translateY(-2px);
}

.skill-icon {
    font-size: 0.85rem;
}

.skill-enter-active,
.skill-leave-active,
.skill-move {
    transition:
        opacity 200ms ease,
        transform 200ms ease;
}

.skill-enter-from,
.skill-leave-to {
    opacity: 0;
    transform: translateY(8px);
}

@media (min-width: 768px) {
    .skills-section {
        padding-block: 5rem;
    }

    .skills-container {
        padding-inline: 1.5rem;
    }

    .skills-eyebrow {
        margin-bottom: 0.5rem;
        font-size: 0.75rem;
    }

    .skills-heading {
        margin-bottom: 2.5rem;
    }

    .skills-layout {
        display: grid;
        grid-template-columns: 15rem minmax(0, 1fr);
        gap: 2.5rem;
        margin-top: 1.5rem;
    }

    .skill-tabs {
        flex-direction: column;
        overflow: visible;
        border-right: 0;
        border-bottom: 0;
        border-left: 2px solid #d1d5db;
    }

    .skill-tab {
        flex: none;
        margin-left: -2px;
        padding: 0.75rem 1rem;
        border-bottom: 0;
        border-left: 2px solid transparent;
        font-size: 1rem;
        text-align: left;
    }

    .skill-tab.is-active {
        border-left-color: #0f6655;
    }

    .skills-list {
        gap: 0.75rem;
    }

    .skill-item {
        gap: 0.75rem;
        padding: 0.75rem 1rem;
        border-radius: 0.75rem;
        font-size: 1rem;
    }

    .skill-icon {
        font-size: 1.125rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .skill-item,
    .skill-enter-active,
    .skill-leave-active,
    .skill-move {
        transition: none;
    }
}
</style>
