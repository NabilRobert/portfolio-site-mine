<script setup lang="ts">
import { computed } from 'vue'
import { profile } from '@/content'
import type { LocaleStrings } from '@/content'
import { useLocale } from '@/composables/useLocale'

// The contact line at the foot of every page, on a parchment panel: by the
// end of the page the sky behind it is bright cloud, so the text brings its
// own background. Links come from content/profile.ts; empty ones are left out.
const { t } = useLocale()
type ContactKey = keyof LocaleStrings['contact']['links']

const links = computed(() => {
  const entries: [ContactKey, string][] = [
    ['github', profile.github],
    ['email', profile.email && `mailto:${profile.email}`],
    ['linkedin', profile.linkedin],
    ['cv', profile.cv],
  ]
  return entries.filter(([, href]) => href).map(([key, href]) => ({ key, href, label: t.value.contact.links[key] }))
})
</script>

<template>
  <footer id="contact" class="frame pt-24 pb-10 md:pt-32">
    <div class="panel mx-auto max-w-3xl px-6 py-6 text-center text-[0.9375rem] leading-relaxed">
      <h2 class="sr-only">{{ t.contact.heading }}</h2>
      <p class="mx-auto max-w-[62ch] text-slate">{{ t.contact.text }}</p>
      <ul class="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-2">
        <li v-for="(l, i) in links" :key="l.key" class="flex gap-x-3">
          <span v-if="i > 0" aria-hidden="true" class="text-gold">◆</span>
          <a
            :href="l.href"
            class="-my-2.5 py-2.5 font-bold text-azure underline decoration-gold underline-offset-[0.3em] hover:text-navy"
            >{{ l.label }}</a
          >
        </li>
      </ul>
    </div>
  </footer>
</template>
