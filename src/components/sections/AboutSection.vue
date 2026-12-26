<script setup lang="ts">
import { computed } from 'vue'
import { profile, shortTitle, withProjects } from '@/content'
import CrestEmblem from '@/components/ui/CrestEmblem.vue'
import ProofItem from '@/components/ui/ProofItem.vue'
import { useLocale } from '@/composables/useLocale'

// Who the author is, as the character sheet that opens the home page: his name
// (the page's h1), role, the one-line lead and how to reach him; then four
// results he can show and the facts a recruiter asks first; then where he
// comes from. On a wide screen the results take the right-hand column; on a
// phone the order is name and contact, results, background, so the first
// screen already says who he is, what he proves and how to reach him. Contact
// details come from content/profile.ts; empty ones are left out.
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
const buttonClass: Record<string, string> = {
  email: 'bg-navy text-parchment hover:bg-slate',
  cv: 'bg-gold-light text-navy hover:bg-mist',
}
</script>

<template>
  <section
    id="about"
    aria-labelledby="about-name"
    class="panel ornate relative grid scroll-mt-8 gap-x-12 gap-y-8 px-5 py-8 sm:px-10 sm:py-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
  >
    <div class="flex flex-col gap-5 lg:col-start-1 lg:row-start-1">
      <div class="flex flex-wrap items-center gap-x-5 gap-y-4">
        <CrestEmblem class="w-20 shrink-0" />
        <div>
          <p class="eyebrow text-gold-ink">{{ t.about.heading }}</p>
          <h1 id="about-name" class="display mt-1.5 text-[2rem] sm:text-[2.75rem]">{{ t.about.name }}</h1>
          <p class="eyebrow mt-3 inline-block rounded-full bg-navy px-3.5 py-1.5 text-parchment">
            {{ t.about.role }}
          </p>
        </div>
      </div>
      <p class="max-w-[40ch] text-xl leading-snug font-bold sm:text-2xl">{{ t.about.lead }}</p>
      <ul class="flex flex-wrap items-center gap-3">
        <li v-for="c in contacts" :key="c.key">
          <a
            v-if="c.isPrimary"
            :href="c.href"
            class="inline-block rounded-md px-5 py-3 font-extrabold break-all shadow-[inset_0_0_0_2px_var(--color-gold)] transition-colors"
            :class="buttonClass[c.key]"
            >{{ c.label }}</a
          >
          <a
            v-else
            :href="c.href"
            class="inline-block px-2 py-3 font-bold text-azure underline decoration-gold underline-offset-[0.3em] hover:text-navy"
            >{{ c.label }}</a
          >
        </li>
      </ul>
    </div>

    <div class="lg:col-start-2 lg:row-span-2 lg:row-start-1">
      <h2 class="display text-xl text-gold-ink">{{ t.about.proofHeading }}</h2>
      <ul class="mt-3 grid gap-2.5">
        <li v-for="p in proof" :key="p.project.slug">
          <ProofItem
            :to="localePath(`/projects/${p.project.slug}`)"
            :claim="p.value"
            :project="shortTitle(p.project.title)"
          />
        </li>
      </ul>
      <dl class="mt-6 grid gap-x-6 gap-y-4 border-t-2 border-mist pt-4 sm:grid-cols-3">
        <div v-for="f in facts" :key="f.key" :class="f.key === 'skills' && 'sm:col-span-3'">
          <dt class="eyebrow text-gold-ink">{{ f.label }}</dt>
          <dd class="mt-1 text-[0.9375rem] leading-relaxed">{{ f.text }}</dd>
        </div>
      </dl>
    </div>

    <div
      class="grid max-w-[62ch] content-start gap-4 text-[1.0625rem] leading-relaxed text-slate lg:col-start-1 lg:row-start-2"
    >
      <p>{{ t.about.experience }}</p>
      <p>{{ t.about.why }}</p>
    </div>
  </section>
</template>
