<script setup lang="ts">
// A section's heading as a small parchment plaque with a gold waypoint
// diamond: it sits straight on the sky, so it carries its own background and
// stays readable over any part of the painting.
withDefaults(defineProps<{ as?: 'h1' | 'h2' | 'h3' | 'p' }>(), { as: 'h2' })
</script>

<template>
  <component
    :is="as"
    class="eyebrow inline-flex items-center gap-2.5 rounded-full border-2 border-gold bg-parchment px-4 py-2 text-navy shadow-lg shadow-night/25"
  >
    <span aria-hidden="true" class="size-2 rotate-45 bg-gold"></span>
    <slot />
  </component>
</template>
