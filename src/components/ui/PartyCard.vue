<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

// One part of an AI system as a member of a party: a navy banner with the
// member's number and role (the part), then the project that plays it, its
// status when it is still being built, and what it guards against.
defineProps<{
  to: RouteLocationRaw
  number: number
  /** The part of the system, e.g. "What the AI can reach". */
  part: string
  /** The project's short name. */
  project: string
  /** A status label, shown only for work still in progress; '' for none. */
  status: string
  line: string
}>()
</script>

<template>
  <RouterLink
    :to
    class="group flex h-full flex-col overflow-hidden rounded-xl border-2 border-gold bg-parchment text-navy shadow-xl shadow-night/25"
  >
    <span class="flex items-center gap-3 bg-navy px-4 py-3 text-parchment">
      <span class="display text-2xl text-gold-light tabular-nums">{{ String(number).padStart(2, '0') }}</span>
      <span class="leading-snug font-extrabold">{{ part }}</span>
    </span>
    <span class="flex flex-col gap-1.5 px-4 pt-3 pb-4">
      <span
        class="flex flex-wrap items-center gap-2 font-extrabold text-azure decoration-gold decoration-2 underline-offset-[0.25em] group-hover:underline"
      >
        {{ project }}
        <span v-if="status" class="eyebrow rounded-full bg-mist px-2 py-0.5 text-navy no-underline">{{ status }}</span>
      </span>
      <span class="text-[0.9375rem] leading-relaxed text-slate">{{ line }}</span>
    </span>
  </RouterLink>
</template>
