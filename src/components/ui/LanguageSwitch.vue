<script setup lang="ts">
import { locales } from '@/content'
import { useLocale } from '@/composables/useLocale'

// EN / 日本語 / ID: the same page in another language, as a row of pills with
// the current one filled in gold. Each label is in its own language, so it is
// marked with `lang` for screen readers.
const { lang, t, switchPath } = useLocale()
</script>

<template>
  <nav :aria-label="t.nav.language">
    <ul class="flex items-center rounded-full bg-parchment/15 p-1 whitespace-nowrap">
      <li v-for="(l, code) in locales" :key="code">
        <RouterLink
          :to="switchPath(code)"
          :hreflang="code"
          :lang="code"
          :aria-current="code === lang ? 'true' : undefined"
          class="block rounded-full px-3 py-1.5 transition-colors"
          :class="code === lang ? 'bg-gold-light text-navy' : 'text-parchment hover:bg-parchment/15'"
          >{{ l.label }}</RouterLink
        >
      </li>
    </ul>
  </nav>
</template>
