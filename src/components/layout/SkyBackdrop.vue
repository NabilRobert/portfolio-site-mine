<script setup lang="ts">
import skyUrl from '@/assets/sky/sky.webp'

// The painted sky behind every page. It is decoration, so screen readers skip
// it; how it moves while scrolling (and when it doesn't) is in styles/motion.css.
</script>

<template>
  <div aria-hidden="true" class="sky-backdrop">
    <img :src="skyUrl" alt="" width="640" height="1493" decoding="async" class="sky-backdrop-image" />
  </div>
</template>
