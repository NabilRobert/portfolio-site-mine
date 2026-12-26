<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import TextLink from '@/components/ui/TextLink.vue'
import { useLocale } from '@/composables/useLocale'

// "Not found", centred on a parchment panel, with one way back.
defineProps<{
  text: string
  back: RouteLocationRaw
  backLabel: string
}>()
const { t } = useLocale()
</script>

<template>
  <section class="panel ornate relative mx-auto my-8 max-w-xl px-6 py-14 text-center md:my-16">
    <p class="eyebrow text-gold-ink">404</p>
    <h1 class="display mt-4 text-4xl sm:text-5xl">{{ t.notFound.heading }}</h1>
    <p class="mt-5 text-lg text-slate">{{ text }}</p>
    <p class="mt-8">
      <TextLink :to="back" accent>{{ backLabel }}</TextLink>
    </p>
  </section>
</template>
