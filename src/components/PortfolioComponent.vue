<template>
  <section id="work" class="section-panel">
    <div class="container px-4">
      <p class="section-path" aria-hidden="true">~/portfolio</p>
      <h1 class="fs-2 section-title">Portfolio</h1>
      <div class="section-rule"></div>

      <!-- Prompts are what is seen; the plain headings are what is announced. -->
      <template v-for="(section, s) in sections" :key="section.dir">
        <h2 class="prompt-heading portfolio__heading">
          <span aria-hidden="true">$ ls {{ section.dir }}/</span>
          <span class="visually-hidden">{{ section.heading }}</span>
        </h2>
        <p class="portfolio__note">{{ section.note }}</p>
        <div
          class="row row-cols-1 g-4 pb-5 portfolio__grid"
          :class="{ 'row-cols-md-2 align-items-stretch': !section.fullWidth }"
        >
          <WorkCard
            v-for="(project, i) in section.projects"
            :key="project.id"
            :status="project.status"
            :source-planned="project.sourcePlanned"
            :title="project.title"
            :description="project.description"
            :image="project.image"
            :alt="project.alt"
            :eager="s === 0 && i === 0"
            :tags="project.tags"
            :links="project.links"
          />
        </div>
      </template>

      <section aria-labelledby="earlier-work-heading">
        <h2 id="earlier-work-heading" class="prompt-heading portfolio__heading">
          <span aria-hidden="true">$ ls archive/</span>
          <span class="visually-hidden">Earlier work</span>
        </h2>
        <p class="portfolio__note">
          Smaller projects from when I was learning full-stack development.
        </p>
        <ul class="earlier list-unstyled">
          <li v-for="project in earlier" :key="project.id" class="earlier__row">
            <div>
              <h3 class="earlier__title">{{ project.title }}</h3>
              <p class="earlier__desc">{{ project.description }}</p>
            </div>
            <div class="earlier__links">
              <a
                v-for="link in project.links"
                :key="link.url"
                class="earlier__link"
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                <AppIcon :name="link.type === 'github' ? 'github' : 'external'" />
                <span>{{ linkLabels[link.type] }}</span>
                <span class="visually-hidden">for {{ project.title }} (opens in a new tab)</span>
              </a>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<script setup>
import AppIcon from './AppIcon.vue'
import WorkCard from './WorkCard.vue'
import { linkLabels, projects } from '@/data/site.js'

const sections = [
  {
    dir: 'featured',
    heading: 'Featured work',
    note:
      'Client websites and PL/B development at Sunbelt. PL/B, the Programming Language for ' +
      'Business, dates back to the 1970s and still runs business software.',
    // One card per row: these carry the longest descriptions, and a screenshot
    // beside the text needs the full width to stay short.
    fullWidth: true,
    projects: projects.filter((project) => project.featured)
  },
  {
    dir: 'open-source',
    heading: 'Open source & personal projects',
    note: 'Projects with public code you can read.',
    projects: projects.filter(
      (project) => !project.featured && !project.inProgress && !project.earlier
    )
  },
  {
    dir: 'in-progress',
    heading: 'In progress',
    note: 'PL/B tools I am building that are not released yet.',
    projects: projects.filter((project) => project.inProgress)
  }
]
const earlier = projects.filter((project) => project.earlier)
</script>

<style scoped>
/* Space below comes from the note or the grid, not the heading. */
.portfolio__heading {
  margin-bottom: 0;
}

.portfolio__note {
  max-width: 66ch;
  /* Avoids leaving one word alone on the last line. */
  text-wrap: pretty;
  margin: 0.4rem 0 0;
  opacity: 0.85;
  font-size: var(--fs-sm);
}

.portfolio__grid {
  /* Grid gutters already add space above the first card. */
  margin-top: 0.5rem;
}

/* In an odd-sized group the lead card spans the row: it is the highlight, and
   the group never ends on an empty slot. */
@media (min-width: 768px) {
  .portfolio__grid > .col:first-child:nth-last-child(odd) {
    flex: 0 0 100%;
    width: 100%;
  }
}

/* Flat rows, like the skills list: these are a record, not a showcase. */
.earlier {
  margin: 1.5rem 0 0;
  border-top: var(--border-hairline);
}

.earlier__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 2rem;
  padding: 1rem 0;
  border-bottom: var(--border-hairline);
}

.earlier__title {
  margin: 0;
  font-size: var(--fs-base);
  font-weight: 500;
}

.earlier__desc {
  margin: 0.15rem 0 0;
  font-size: var(--fs-sm);
  opacity: 0.85;
}

.earlier__links {
  display: flex;
  gap: 1rem;
}

/* As tall as the nav links, so they are easy to tap. */
.earlier__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.25rem;
  gap: 0.4rem;
  color: var(--c-cream);
  font-size: var(--fs-sm);
  text-decoration: none;
  transition: color var(--dur-fast) var(--ease);
}

.earlier__link:hover,
.earlier__link:focus-visible {
  color: var(--c-warm);
  text-decoration: underline;
}
</style>
