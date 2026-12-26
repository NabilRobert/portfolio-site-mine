<script setup lang="ts">
import { computed } from 'vue'
import { finishedStatuses } from '@/content/constants'
import { shortTitle, withProjects } from '@/content'
import type { Project } from '@/content'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import PartyCard from '@/components/ui/PartyCard.vue'
import { useLocale } from '@/composables/useLocale'

// How the author thinks about AI: the motto on a banner, then how he reasons
// and how he designs the experience around the model (with an example from
// each project that shows it), each on its own panel; then the parts of an AI
// system as a party of seven, each played by the project that builds it. Every
// line's claim comes from that project's own page; a part whose project is
// still being built says so with its status.
const { lang, t, localePath } = useLocale()
const lines = computed(() => Object.values(t.value.approach.lines))
const parts = computed(() => withProjects(lang.value, t.value.approach.parts))
const workflowExamples = computed(() => withProjects(lang.value, t.value.approach.workflow.examples))
const statusOf = (project: Project) =>
  project.status && !finishedStatuses.includes(project.status) ? t.value.status[project.status] : ''
</script>

<template>
  <section aria-labelledby="approach-heading" class="flex flex-col items-center">
    <SectionLabel id="approach-heading">{{ t.approach.heading }}</SectionLabel>
    <p
      class="display mt-5 bg-navy px-10 py-4 text-center text-2xl text-parchment shadow-[0_0_0_2px_var(--color-gold)] [clip-path:polygon(0_0,100%_0,calc(100%-1.25rem)_50%,100%_100%,0_100%,1.25rem_50%)] sm:px-16 sm:text-4xl"
    >
      {{ t.approach.motto }}
    </p>

    <div class="mt-10 grid w-full gap-6 lg:grid-cols-2">
      <ul class="panel ornate relative grid content-start gap-3.5 px-6 py-7 text-[1.0625rem] leading-relaxed sm:px-9">
        <li v-for="line in lines" :key="line">{{ line }}</li>
      </ul>
      <div class="panel ornate relative px-6 py-7 sm:px-9">
        <p class="text-[1.0625rem] leading-relaxed">{{ t.approach.workflow.line }}</p>
        <ul class="mt-4 grid gap-3">
          <li v-for="e in workflowExamples" :key="e.project.slug">
            <RouterLink
              :to="localePath(`/projects/${e.project.slug}`)"
              class="group block rounded-lg border border-mist bg-vellum px-4 py-3"
            >
              <span
                class="eyebrow block text-azure decoration-gold decoration-2 underline-offset-[0.25em] group-hover:underline"
                >{{ shortTitle(e.project.title) }}</span
              >
              <span class="mt-1 block leading-relaxed">{{ e.value }}</span>
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>

    <h3 class="panel mt-14 max-w-3xl px-6 py-4 text-center text-lg leading-snug font-extrabold sm:text-xl">
      {{ t.approach.partsHeading }}
    </h3>
    <!-- role="list" keeps the numbered list a list for screen readers in Safari,
         which drops it when list markers are removed. -->
    <ol role="list" class="mt-6 grid w-full gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <li v-for="(p, i) in parts" :key="p.project.slug">
        <PartyCard
          :to="localePath(`/projects/${p.project.slug}`)"
          :number="i + 1"
          :part="p.value.part"
          :project="shortTitle(p.project.title)"
          :status="statusOf(p.project)"
          :line="p.value.line"
        />
      </li>
    </ol>
  </section>
</template>
