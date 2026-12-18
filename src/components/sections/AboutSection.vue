<script setup lang="ts">
import { computed } from 'vue'
import { profile, shortTitle, withProjects } from '@/content'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import { useLocale } from '@/composables/useLocale'

// Who the author is, at the top of the home page: what he does, four results
// he can show (two by two, so each keeps a readable width), where he is, what
// he is looking for and how to reach him. A recruiter needs this first and
// won't scroll for it, so it comes before the projects. Contact details come
// from content/profile.ts; empty ones are left out.
const { lang, t, localePath } = useLocale()
const proof = computed(() => withProjects(lang.value, t.value.about.proof))
const facts = computed(() => Object.entries(t.value.about.facts).map(([key, fact]) => ({ key, ...fact })))
const contacts = computed(() =>
  [
    { key: 'email', href: profile.email && `mailto:${profile.email}`, label: profile.email, isPrimary: true },
    { key: 'cv', href: profile.cv, label: t.value.contact.links.cv, isPrimary: true },
    { key: 'linkedin', href: profile.linkedin, label: t.value.contact.links.linkedin, isPrimary: false },
    { key: 'github', href: profile.github, label: t.value.contact.links.github, isPrimary: false },
  ].filter((c) => c.href),
)
</script>

<template>
  <section id="about" aria-labelledby="about-heading" class="grid gap-x-12 gap-y-6 scroll-mt-8 md:grid-cols-12">
    <SectionLabel id="about-heading" class="md:col-span-3">{{ t.about.heading }}</SectionLabel>
    <div class="md:col-span-9 md:border-t md:border-rust md:pt-3">
      <p class="max-w-[40ch] text-xl leading-snug text-cream sm:text-2xl lg:text-[1.75rem] lg:leading-[1.4]">
        {{ t.about.lead }}
      </p>
      <p class="mt-5 max-w-[62ch] text-lg leading-relaxed text-skin">{{ t.about.experience }}</p>
      <p class="mt-4 max-w-[62ch] text-lg leading-relaxed text-cream">{{ t.about.why }}</p>

      <h3 class="eyebrow mt-10 text-skin">{{ t.about.proofHeading }}</h3>
      <ul class="mt-4 grid gap-6 sm:grid-cols-2">
        <li v-for="p in proof" :key="p.project.slug">
          <RouterLink :to="localePath(`/projects/${p.project.slug}`)" class="group block border-l-2 border-yellow pl-4">
            <span class="block leading-relaxed text-cream">{{ p.value }}</span>
            <span
              class="eyebrow mt-2 block text-skin decoration-yellow underline-offset-[0.25em] group-hover:underline"
              >{{ shortTitle(p.project.title) }}</span
            >
          </RouterLink>
        </li>
      </ul>

      <!-- Side by side, so the facts fill the row instead of running down one
           narrow column. The skills list is the longest: it has a row of its
           own above the three short facts, and on a wide screen shares one
           row with them, taking two of the five columns. -->
      <dl class="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-3 xl:grid-cols-5">
        <div v-for="f in facts" :key="f.key" :class="f.key === 'skills' && 'sm:col-span-3 xl:col-span-2'">
          <dt class="eyebrow text-skin">{{ f.label }}</dt>
          <dd class="mt-2 leading-relaxed text-yellow">{{ f.text }}</dd>
        </div>
      </dl>

      <ul class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <li v-for="c in contacts" :key="c.key">
          <a
            :href="c.href"
            :class="
              c.isPrimary
                ? 'inline-block bg-yellow px-4 py-2.5 font-semibold text-ink transition-colors hover:bg-cream'
                : '-my-2.5 inline-block py-2.5 text-cream underline decoration-rust underline-offset-[0.3em] hover:text-yellow'
            "
            >{{ c.label }}</a
          >
        </li>
      </ul>
    </div>
  </section>
</template>
