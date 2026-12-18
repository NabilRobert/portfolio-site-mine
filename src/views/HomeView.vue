<script setup lang="ts">
import { computed } from 'vue'
import ProjectGrid from '@/components/sections/ProjectGrid.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ApproachSection from '@/components/sections/ApproachSection.vue'
import { getProjectsByStage, homeHead } from '@/content'
import { useLocale } from '@/composables/useLocale'
import { usePageHead } from '@/composables/usePageHead'

// Who the author is first, then how he builds with AI, then the projects: the best finished ones, the
// rest of the finished ones, then the work still in progress or planned.
const { lang, t } = useLocale()
const groups = computed(() => getProjectsByStage(lang.value))
usePageHead(() => homeHead(t.value))
</script>

<template>
  <div class="grid gap-24 md:gap-32">
    <AboutSection />
    <ApproachSection />
    <ProjectGrid
      v-for="(g, i) in groups"
      :id="g.id"
      :key="g.id"
      :label="t.stages[g.id]"
      :projects="g.projects"
      :is-first="i === 0"
    />
  </div>
</template>
