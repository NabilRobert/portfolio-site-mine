<script setup lang="ts">
import { computed } from 'vue'
import { shortTitle } from '@/content'
import type { Project } from '@/content'
import CoverImage from '@/components/ui/CoverImage.vue'
import { useLocale } from '@/composables/useLocale'

// A project in a grid: its tall cover, then a caption with its number, short
// name, a line in plain words and the technical summary. The whole card is one link; the cover is decorative
// because the caption already names the project.
const props = defineProps<{
  project: Project
  /** Position in the grid, from 1; shown as "01". */
  number: number
  /** Load the cover straight away, for the first card on the screen. */
  eager?: boolean
}>()
const { t, localePath } = useLocale()
const name = computed(() => shortTitle(props.project.title))
</script>

<template>
  <RouterLink :to="localePath(`/projects/${project.slug}`)" class="group block focus-visible:outline-offset-8">
    <CoverImage :src="project.cover" :glyph="name.charAt(0)" :eager />
    <div class="mt-5 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2">
      <span class="eyebrow pt-1 text-skin tabular-nums">{{ String(number).padStart(2, '0') }}</span>
      <!-- Tags sit beside the name rather than on the cover, where they would hide its lettering. -->
      <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
        <h3
          class="text-lg leading-snug font-semibold text-cream decoration-yellow underline-offset-[0.25em] group-hover:underline"
        >
          {{ name }}
        </h3>
        <span v-if="project.featured" class="eyebrow bg-yellow px-2 py-0.5 text-ink">{{ t.featured.label }}</span>
        <span v-if="project.draft" class="eyebrow bg-cream px-2 py-0.5 text-ink">{{ t.featured.draft }}</span>
      </div>
      <p class="col-start-2 mt-1.5 leading-relaxed text-cream">{{ project.pitch }}</p>
      <p class="col-start-2 mt-1.5 text-[0.9375rem] leading-relaxed text-skin">{{ project.summary }}</p>
    </div>
  </RouterLink>
</template>
