<script setup lang="ts">
import { computed } from 'vue'
import ProjectGrid from '@/components/sections/ProjectGrid.vue'
import { getProjectsByCategory, projectsHead } from '@/content'
import { useLocale } from '@/composables/useLocale'
import { usePageHead } from '@/composables/usePageHead'

const { lang, t } = useLocale()
const groups = computed(() => getProjectsByCategory(lang.value))

usePageHead(() => projectsHead(t.value))
</script>

<template>
  <header class="panel ornate relative max-w-3xl px-6 py-8 sm:px-10">
    <h1 class="display text-4xl sm:text-5xl">{{ t.projectsPage.heading }}</h1>
    <p class="mt-4 text-lg leading-relaxed text-slate sm:text-xl">{{ t.projectsPage.lead }}</p>
  </header>
  <div class="mt-14 grid gap-20 md:mt-16 md:gap-28">
    <ProjectGrid
      v-for="(g, i) in groups"
      :id="g.id"
      :key="g.id"
      :label="t.categories[g.id]"
      :projects="g.projects"
      :is-first="i === 0"
    />
  </div>
</template>
