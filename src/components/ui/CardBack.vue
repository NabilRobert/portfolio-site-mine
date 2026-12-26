<script setup lang="ts">
// The back of a project card, seen while it turns over (styles/motion.css):
// a gold compass rose on navy, drawn for this site. Decorative.
</script>

<template>
  <span aria-hidden="true" class="grid size-full place-items-center rounded-md bg-navy">
    <svg viewBox="0 0 120 120" class="w-1/2 text-gold-light" fill="none" stroke="currentColor">
      <circle cx="60" cy="60" r="52" stroke-width="2" />
      <circle cx="60" cy="60" r="44" stroke-width="1" opacity="0.6" />
      <path d="M60 8 L68 52 L112 60 L68 68 L60 112 L52 68 L8 60 L52 52 Z" fill="currentColor" stroke="none" />
      <path
        d="M60 30 L64 56 L90 60 L64 64 L60 90 L56 64 L30 60 L56 56 Z"
        class="text-navy"
        fill="currentColor"
        stroke="none"
      />
      <circle cx="60" cy="60" r="5" fill="currentColor" stroke="none" />
    </svg>
  </span>
</template>
