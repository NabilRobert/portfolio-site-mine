<script setup lang="ts">
import type { Project } from '@/content'
import ProjectCard from '@/components/ui/ProjectCard.vue'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import type { CardTone } from '@/components/ui/cardFrame'

// One group of projects (a category, or a stage on the home page): a plaque,
// then a row of cards, three across on a wide screen. A dotted gold route runs
// behind the cards, so the groups read as stops on one journey down the page.
defineProps<{
  /** Makes the heading's id, `group-<id>`. */
  id: string
  label: string
  projects: Project[]
  /** The first grid on the page: its first cover is on the first screen, so it loads straight away. */
  isFirst?: boolean
  /** One frame for every card in the group; without it, each card picks its own. */
  tone?: CardTone
}>()
</script>

<template>
  <section :aria-labelledby="`group-${id}`" class="relative isolate">
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      class="absolute inset-0 -z-10 size-full"
      fill="none"
    >
      <path
        d="M4 0 C 30 18, 70 8, 96 30 S 40 62, 50 100"
        class="stroke-gold-light/80"
        stroke-width="3"
        stroke-dasharray="2 12"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    <SectionLabel :id="`group-${id}`">{{ label }}</SectionLabel>
    <ul class="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
      <li v-for="(p, i) in projects" :key="p.slug">
        <ProjectCard :project="p" :number="i + 1" :eager="isFirst && i === 0" :tone />
      </li>
    </ul>
  </section>
</template>
