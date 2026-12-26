<script setup lang="ts">
import { computed } from 'vue'
import { shortTitle } from '@/content'
import type { Project } from '@/content'
import CoverImage from '@/components/ui/CoverImage.vue'
import CardBack from '@/components/ui/CardBack.vue'
import { frameClasses, toneForProject } from '@/components/ui/cardFrame'
import type { CardTone } from '@/components/ui/cardFrame'
import { useLocale } from '@/composables/useLocale'

// A project as a collectible card: the cover in a metal frame (its tone set by
// the grid), which turns over from its back as it scrolls into view, then a
// parchment caption with its number, short name, a line in plain words and the
// technical summary. The caption never turns, so it is readable at once. The
// whole card is one link; the cover is decorative because the caption names
// the project.
const props = defineProps<{
  project: Project
  /** Position in the grid, from 1; shown as "01". */
  number: number
  /** Load the cover straight away, for the first card on the screen. */
  eager?: boolean
  /** The frame's metal; without one, it follows the project's own status. */
  tone?: CardTone
}>()
const { t, localePath } = useLocale()
const name = computed(() => shortTitle(props.project.title))
const frame = computed(() => frameClasses[props.tone ?? toneForProject(props.project)])
</script>

<template>
  <RouterLink :to="localePath(`/projects/${project.slug}`)" class="group block h-full rounded-xl">
    <div class="perspective-[75rem]">
      <div class="card-turn relative">
        <div
          class="card-face rounded-xl bg-linear-160 p-2 shadow-xl shadow-night/40 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1.5"
          :class="frame"
        >
          <CoverImage :src="project.cover" :glyph="name.charAt(0)" :eager />
        </div>
        <div class="card-back rounded-xl bg-linear-160 p-2" :class="frame"><CardBack /></div>
      </div>
    </div>
    <div class="panel mt-4 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2 px-4 py-4">
      <span class="eyebrow pt-1 text-gold-ink tabular-nums">{{ String(number).padStart(2, '0') }}</span>
      <!-- Tags sit beside the name rather than on the cover, where they would hide its picture. -->
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
        <h3
          class="text-lg leading-snug font-extrabold text-navy decoration-gold decoration-2 underline-offset-[0.25em] group-hover:underline"
        >
          {{ name }}
        </h3>
        <span v-if="project.featured" class="eyebrow rounded-full bg-gold-light px-2.5 py-0.5 text-navy">{{
          t.featured.label
        }}</span>
        <span v-if="project.draft" class="eyebrow rounded-full bg-mist px-2.5 py-0.5 text-navy">{{
          t.featured.draft
        }}</span>
      </div>
      <p class="col-start-2 mt-1.5 leading-relaxed text-navy">{{ project.pitch }}</p>
      <p class="col-start-2 mt-1.5 text-[0.9375rem] leading-relaxed text-slate">{{ project.summary }}</p>
    </div>
  </RouterLink>
</template>
