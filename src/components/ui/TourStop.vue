<script setup lang="ts">
import { computed } from 'vue'
import type { KeyEntry } from '@/content'
import { useLocale } from '@/composables/useLocale'

// One stop on a project's guided tour, on its own parchment panel like an
// entry in a quest log: a numbered title, the screenshot or chart in a gold
// frame, a walk-through of what the reader is looking at, and beside it a key
// that says what each term, number and colour means, for a reader new to the
// project. An animation's `still` replaces it for visitors who prefer reduced
// motion, and a chart's `narrow` version replaces it on phones, where the wide
// one would shrink its text out of reading size.
const props = withDefaults(
  defineProps<{
    number: number
    src: string
    alt: string
    still?: string
    narrow?: string
    caption?: string
    /** Paragraphs separated by a blank line. */
    description?: string
    terms?: KeyEntry[]
  }>(),
  { still: '', narrow: '', caption: '', description: '', terms: () => [] },
)
const { t } = useLocale()
const paragraphs = computed(() =>
  props.description
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean),
)
</script>

<template>
  <div class="panel grid gap-x-10 gap-y-6 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-12">
    <div class="lg:col-span-8">
      <h3 v-if="caption" class="flex items-center gap-3">
        <span
          class="display grid size-10 shrink-0 place-items-center rounded-full bg-navy text-base text-gold-light tabular-nums"
          >{{ String(number).padStart(2, '0') }}</span
        >
        <span class="text-lg leading-snug font-extrabold">{{ caption }}</span>
      </h3>
      <picture class="mt-4 block">
        <source v-if="still" media="(prefers-reduced-motion: reduce)" :srcset="still" />
        <source v-if="narrow" media="(width < 40rem)" :srcset="narrow" />
        <img
          :src
          :alt
          loading="lazy"
          decoding="async"
          class="block h-auto w-full rounded-md border-4 border-gold bg-navy"
        />
      </picture>
      <div v-if="paragraphs.length" class="mt-5 grid max-w-[68ch] gap-3 text-[1.0625rem] leading-relaxed">
        <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
      </div>
    </div>
    <div v-if="terms.length" class="lg:col-span-4 lg:pt-14">
      <div class="rounded-lg border border-mist bg-vellum px-4 py-4">
        <h4 class="eyebrow text-gold-ink">{{ t.project.key }}</h4>
        <dl class="mt-3 grid gap-3.5 text-[0.9375rem] leading-relaxed">
          <div v-for="k in terms" :key="k.term">
            <dt class="font-extrabold">{{ k.term }}</dt>
            <dd class="mt-0.5 text-slate">{{ k.meaning }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</template>
