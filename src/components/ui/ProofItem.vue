<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

// One result the author can show, as an achievement on his character sheet: a
// gold medal, the claim in his words, and the project that proves it, linking
// to that project's page.
defineProps<{
  to: RouteLocationRaw
  /** The claim, as written in the locale file. */
  claim: string
  /** The project's short name. */
  project: string
}>()
</script>

<template>
  <RouterLink :to class="group flex gap-3.5 rounded-lg border border-mist bg-vellum px-4 py-3 text-navy">
    <svg aria-hidden="true" viewBox="0 0 30 30" class="mt-0.5 size-7 shrink-0">
      <circle cx="15" cy="15" r="13" class="fill-gold-light stroke-gold" stroke-width="2" />
      <path
        d="M15 7 l2.4 5 5.4 .6 -4 3.7 1.1 5.4 -4.9 -2.8 -4.9 2.8 1.1 -5.4 -4 -3.7 5.4 -.6 z"
        class="fill-gold-ink"
      />
    </svg>
    <span class="flex flex-col gap-1">
      <span class="leading-relaxed">{{ claim }}</span>
      <span class="eyebrow text-azure decoration-gold decoration-2 underline-offset-[0.25em] group-hover:underline">{{
        project
      }}</span>
    </span>
  </RouterLink>
</template>
