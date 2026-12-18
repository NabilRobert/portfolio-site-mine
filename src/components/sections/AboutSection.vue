<script setup lang="ts">
import { computed } from 'vue'
import { profile } from '@/content'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import { useLocale } from '@/composables/useLocale'

// Who the author is, at the top of the home page: what he does, where he is,
// what he is looking for and how to reach him. A recruiter needs this first
// and won't scroll for it, so it comes before the projects. Contact details
// come from content/profile.ts; empty ones are left out.
const { t } = useLocale()
const facts = computed(() => Object.values(t.value.about.facts))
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

      <dl class="mt-8 grid max-w-[62ch] gap-y-3 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-6">
        <template v-for="f in facts" :key="f.label">
          <dt class="eyebrow pt-1 text-skin">{{ f.label }}</dt>
          <dd class="text-lg leading-relaxed text-yellow">{{ f.text }}</dd>
        </template>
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
