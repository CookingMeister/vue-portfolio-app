<template>
  <article class="col work-card-column">
    <div class="work-card plate h-100" :class="{ 'work-card--media': image }">
      <img
        v-if="image"
        class="work-card__media"
        :src="image"
        :alt="alt"
        width="640"
        height="360"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
      />

      <div class="work-card__body">
        <div class="work-card__head">
          <h3 class="work-card__title h5">{{ title }}</h3>
          <p v-if="status" class="chip work-card__status">{{ status }}</p>
        </div>

        <p class="work-card__desc">{{ description }}</p>

        <div class="work-card__meta">
          <ul v-if="tags?.length" class="work-card__tags list-unstyled">
            <li v-for="tag in tags" :key="tag" class="chip">{{ tag }}</li>
          </ul>

          <div v-if="links.length" class="work-card__links">
            <a
              v-for="link in links"
              :key="link.url"
              class="work-card__link"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AppIcon :name="link.type === 'github' ? 'github' : 'external'" />
              <span>{{ link.label ?? linkLabels[link.type] }}</span>
              <span class="visually-hidden">for {{ title }} (opens in a new tab)</span>
            </a>
          </div>
          <!-- The lock tracks closed-source status, not a missing screenshot. -->
          <p v-else class="work-card__closed">
            <AppIcon :name="sourcePlanned ? 'journalCode' : 'lock'" />
            <span>{{ sourcePlanned ? 'Sample source planned' : 'Closed source' }}</span>
          </p>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import AppIcon from './AppIcon.vue'
import { linkLabels } from '@/data/site.js'

defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: '' },
  alt: { type: String, default: '' },
  /** Set on the card in view when the page opens, so its screenshot is not held back. */
  eager: { type: Boolean, default: false },
  tags: { type: Array, default: () => [] },
  status: { type: String, default: '' },
  sourcePlanned: { type: Boolean, default: false },
  /** Each entry is `{ type: 'github' | 'demo' | 'site', url, label? }`. */
  links: { type: Array, default: () => [] }
})
</script>

<style scoped>
/* The available column width, not the viewport, determines the layout: stacked, then
   a screenshot beside the text, then three columns on a full-width card. */
.work-card-column {
  --media-width: 20rem;
  --column-gap: 2.5rem;
  container-type: inline-size;
}

/* Static terminal plates: only the actual links respond to interaction. */
.work-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.work-card__media {
  display: block;
  flex-shrink: 0;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  /* Any crop comes off the right and bottom, so logos and headlines stay whole. */
  object-position: top left;
}

.work-card__body {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1.1rem 1.25rem 1.25rem;
}

.work-card__head,
.work-card__meta {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

/* Takes the spare height, so link rows align across a row of cards. */
.work-card__meta {
  flex: 1;
}

.work-card__title {
  margin: 0;
  color: var(--c-accent);
}

.work-card__status {
  align-self: flex-start;
  margin: 0;
}

/* Capped at a comfortable reading length, about 70 characters a line. */
.work-card__desc {
  max-width: 60ch;
  margin: 0;
  font-size: var(--fs-sm);
}

.work-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0;
}

.work-card__links,
.work-card__closed {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1rem;
  min-height: 2.25rem;
  margin: auto 0 0;
}

/* As tall as the nav links, so they are easy to tap. */
.work-card__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.25rem;
  gap: 0.4rem;
  color: var(--c-cream);
  font-size: var(--fs-sm);
  text-decoration: none;
  transition: color var(--dur-fast) var(--ease);
}

.work-card__link:hover,
.work-card__link:focus-visible {
  color: var(--c-warm);
  text-decoration: underline;
}

.work-card__closed {
  gap: 0.4rem;
  align-items: center;
  font-size: var(--fs-sm);
  opacity: 0.75;
}

/* Only wide cards have room for a screenshot beside the description. The ratio sets
   the least height, so a tall screenshot is cropped and never stretches its card. */
@container (min-width: 48rem) {
  .work-card--media {
    flex-direction: row;
  }

  .work-card__media {
    flex: 0 0 var(--media-width);
    width: var(--media-width);
    align-self: stretch;
    aspect-ratio: 16 / 10;
  }
}

/* Full-width cards: tags and links move into a column of their own. Without a
   screenshot the title takes its place, so descriptions line up down the page. */
@container (min-width: 66rem) {
  .work-card__body {
    display: grid;
    grid-template-columns: calc(var(--media-width) - var(--column-gap)) 32rem 1fr;
    column-gap: var(--column-gap);
    align-content: start;
  }

  .work-card--media .work-card__body {
    grid-template-columns: 32rem 1fr;
    grid-template-rows: auto 1fr;
  }

  .work-card--media .work-card__meta {
    grid-row: 1 / span 2;
    grid-column: 2;
  }

  .work-card__links,
  .work-card__closed {
    margin-top: 0;
  }
}
</style>
