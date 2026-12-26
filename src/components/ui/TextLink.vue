<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
// An underlined text link on a parchment panel: `to` for a page on this site,
// `href` for anywhere else. Links out carry a small arrow, so the reader knows
// they leave the site.
withDefaults(
  defineProps<{
    to?: RouteLocationRaw
    href?: string
    /** Bold navy with a heavier gold rule, for the one link that matters most. */
    accent?: boolean
  }>(),
  { to: undefined, href: undefined, accent: false },
)
</script>

<template>
  <component
    :is="to ? 'RouterLink' : 'a'"
    v-bind="to ? { to } : { href }"
    class="underline decoration-gold underline-offset-[0.3em] transition-colors hover:text-navy"
    :class="accent ? 'font-extrabold text-navy decoration-2' : 'font-bold text-azure decoration-1'"
    ><slot /><span v-if="href" aria-hidden="true" class="ml-1 inline-block no-underline">↗</span></component
  >
</template>
