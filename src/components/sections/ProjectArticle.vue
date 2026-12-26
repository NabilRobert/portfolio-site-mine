<script setup lang="ts">
import { computed } from 'vue'
import { splitTitle } from '@/content'
import type { Project, ProjectDetails } from '@/content'
import CoverImage from '@/components/ui/CoverImage.vue'
import TextLink from '@/components/ui/TextLink.vue'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import TourStop from '@/components/ui/TourStop.vue'
import { useLocale } from '@/composables/useLocale'

// A project's own page, laid out like a character sheet for the project: one
// framed parchment panel with the name as the headline and the rest of the
// title as its subtitle, the cover in a gold frame with the facts and links
// beside the Markdown write-up; then a guided tour of any screenshots, each
// stop on its own panel with its key.
const props = defineProps<{
  project: Project
  /** The write-up and tour; empty while they are still loading. */
  details: ProjectDetails
  /** True when the write-up and tour could not be loaded. */
  detailsFailed?: boolean
}>()
const { t, localePath } = useLocale()
const title = computed(() => splitTitle(props.project.title))
const statusLabel = computed(() => (props.project.status ? t.value.status[props.project.status] : ''))
const links = computed(() => [...props.project.links].sort((a, b) => Number(!!b.primary) - Number(!!a.primary)))
const reloadPage = () => window.location.reload()
</script>

<template>
  <article>
    <RouterLink
      :to="localePath('/projects')"
      class="eyebrow inline-block rounded-full bg-parchment/15 px-4 py-2.5 text-parchment transition-colors hover:bg-parchment/25"
      >← {{ t.project.back }}</RouterLink
    >

    <div class="panel ornate relative mt-6 px-5 py-8 sm:px-10 sm:py-11">
      <header>
        <p class="eyebrow text-gold-ink">{{ t.categories[project.category] }}</p>
        <h1 class="mt-3">
          <span class="display block text-[2.25rem] sm:text-5xl lg:text-6xl">{{ title.name }}</span>
          <span
            v-if="title.rest"
            class="mt-3 block max-w-[32ch] text-xl leading-snug font-bold text-slate first-letter:uppercase sm:text-2xl"
            >{{ title.rest }}</span
          >
        </h1>
      </header>

      <div class="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-12 xl:gap-x-16">
        <div class="md:col-span-5 lg:col-span-4">
          <div class="rounded-xl bg-linear-160 from-gold-light via-gold to-gold-ink p-2 shadow-xl shadow-night/30">
            <CoverImage :src="project.cover" :alt="project.coverAlt" :glyph="title.name.charAt(0)" eager />
          </div>
          <div class="mt-6 rounded-lg border border-mist bg-vellum px-4 py-4 text-[0.9375rem]">
            <dl class="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] gap-x-4 gap-y-3">
              <template v-if="project.stack">
                <dt class="eyebrow pt-0.5 text-gold-ink">{{ t.project.stack }}</dt>
                <dd>{{ project.stack }}</dd>
              </template>
              <template v-if="statusLabel">
                <dt class="eyebrow pt-0.5 text-gold-ink">{{ t.project.status }}</dt>
                <dd>{{ statusLabel }}</dd>
              </template>
            </dl>
            <h2 class="eyebrow mt-5 border-t-2 border-mist pt-4 text-gold-ink">{{ t.project.links }}</h2>
            <ul class="mt-3 grid gap-2.5">
              <li v-for="l in links" :key="l.href">
                <TextLink :href="l.href" :accent="l.primary">{{ l.label }}</TextLink>
              </li>
            </ul>
          </div>
        </div>

        <div class="md:col-span-7 lg:col-start-6">
          <p v-if="detailsFailed" role="alert" class="border-l-4 border-gold pl-4 text-lg leading-relaxed">
            {{ t.project.loadFailed }}
            <button
              type="button"
              class="mt-3 block font-bold text-azure underline decoration-gold underline-offset-[0.25em] hover:text-navy"
              @click="reloadPage"
            >
              {{ t.project.reload }}
            </button>
          </p>
          <!-- Trusted content: Markdown written in this repo, rendered at build time. -->
          <div v-else class="prose-editorial" v-html="details.html"></div>
        </div>
      </div>
    </div>

    <section v-if="details.screenshots.length" aria-labelledby="screenshots-heading" class="mt-16 md:mt-24">
      <SectionLabel id="screenshots-heading">{{ t.project.screenshots }}</SectionLabel>
      <ol class="mt-8 grid gap-10">
        <li v-for="(s, i) in details.screenshots" :key="s.src">
          <TourStop :number="i + 1" v-bind="s" />
        </li>
      </ol>
    </section>
  </article>
</template>
