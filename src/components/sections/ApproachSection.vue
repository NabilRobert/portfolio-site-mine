<script setup lang="ts">
import { computed } from 'vue'
import { finishedStatuses } from '@/content/constants'
import { shortTitle, withProjects } from '@/content'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import { useLocale } from '@/composables/useLocale'

// How the author thinks about AI, how he designs the experience around it
// (with an example from each project that shows it), then the parts of an AI
// system with the project that builds each one and what it puts around the
// model. Every
// line's claim comes from that project's own page; a part whose project is
// still being built says so with its status.
const { lang, t, localePath } = useLocale()
const lines = computed(() => Object.values(t.value.approach.lines))
const parts = computed(() => withProjects(lang.value, t.value.approach.parts))
const workflowExamples = computed(() => withProjects(lang.value, t.value.approach.workflow.examples))
</script>

<template>
  <section aria-labelledby="approach-heading" class="grid gap-x-12 gap-y-6 md:grid-cols-12">
    <SectionLabel id="approach-heading" class="md:col-span-3">{{ t.approach.heading }}</SectionLabel>
    <!-- How he thinks and how he designs the experience sit side by side on a
         wide screen, so neither leaves a tall empty column beside it. -->
    <div class="grid gap-x-12 gap-y-8 md:col-span-9 md:border-t md:border-rust md:pt-3 lg:grid-cols-2">
      <p class="display text-2xl text-yellow sm:text-3xl lg:col-span-2">{{ t.approach.motto }}</p>
      <ul class="grid content-start gap-3 text-lg leading-relaxed text-cream">
        <li v-for="line in lines" :key="line">{{ line }}</li>
      </ul>
      <div>
        <p class="text-lg leading-relaxed text-cream">{{ t.approach.workflow.line }}</p>
        <ul class="mt-4 grid gap-3">
          <li v-for="e in workflowExamples" :key="e.project.slug">
            <RouterLink
              :to="localePath(`/projects/${e.project.slug}`)"
              class="group block border-l-2 border-yellow pl-4"
            >
              <span class="eyebrow block text-skin decoration-yellow underline-offset-[0.25em] group-hover:underline">{{
                shortTitle(e.project.title)
              }}</span>
              <span class="mt-1 block leading-relaxed text-skin">{{ e.value }}</span>
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>

    <!-- The parts use the full width, with the heading as the first cell, so
         seven parts and the heading fill two rows of four. role="list" keeps
         the list a list for screen readers, which drop it under display: contents. -->
    <div class="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:col-span-12 xl:grid-cols-4">
      <h3 class="text-lg leading-snug font-semibold text-cream">{{ t.approach.partsHeading }}</h3>
      <ol role="list" class="contents">
        <li v-for="(p, i) in parts" :key="p.project.slug">
          <RouterLink :to="localePath(`/projects/${p.project.slug}`)" class="group block border-l-2 border-red pl-4">
            <span class="eyebrow block text-skin tabular-nums">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="mt-1 block font-semibold text-cream">{{ p.value.part }}</span>
            <span
              class="mt-1 flex flex-wrap items-baseline gap-x-2 text-[0.9375rem] text-yellow decoration-yellow underline-offset-[0.25em] group-hover:underline"
            >
              {{ shortTitle(p.project.title) }}
              <span
                v-if="p.project.status && !finishedStatuses.includes(p.project.status)"
                class="eyebrow bg-cream px-1.5 py-0.5 text-ink no-underline"
                >{{ t.status[p.project.status] }}</span
              >
            </span>
            <span class="mt-2 block text-[0.9375rem] leading-relaxed text-skin">{{ p.value.line }}</span>
          </RouterLink>
        </li>
      </ol>
    </div>
  </section>
</template>
