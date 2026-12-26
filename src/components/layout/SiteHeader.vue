<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { profile } from '@/content'
import LanguageSwitch from '@/components/ui/LanguageSwitch.vue'
import { useLocale } from '@/composables/useLocale'

// The masthead, on the dark top of the sky: page links on the left, contact
// and the language switch on the right. Contact is here, on every page and on
// phones too, so no one has to scroll to reach the author. The home page opens
// with the author's character sheet, which carries his name as the page's h1,
// so the small wordmark here appears only on the other pages, as a way home.
// Links get padding offset by an equal negative margin: a tap area of about
// 44 px on a phone, with nothing on screen moving.
const route = useRoute()
const { t, localePath } = useLocale()
const page = computed(() => String(route.name ?? ''))
const isHome = computed(() => page.value.startsWith('home-'))
// Only "Work" is a page of its own; the other two are places on a page.
const links = computed(() => [
  { key: 'work', to: localePath('/projects'), label: t.value.nav.work, current: page.value.startsWith('projects-') },
  { key: 'about', to: { path: localePath('/'), hash: '#about' }, label: t.value.nav.about, current: false },
  { key: 'contact', to: { hash: '#contact' }, label: t.value.nav.contact, current: false },
])
</script>

<template>
  <header class="frame flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-6 pb-8 lg:pt-8 lg:pb-10">
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
      <p v-if="!isHome">
        <RouterLink
          :to="localePath('/')"
          class="display -mx-1 -my-2 block px-1 py-2 text-lg text-parchment transition-colors hover:text-gold-light"
          >{{ t.about.name }}</RouterLink
        >
      </p>
      <nav :aria-label="t.nav.label">
        <ul class="flex gap-x-1 text-[0.9375rem] font-bold whitespace-nowrap">
          <li v-for="l in links" :key="l.key">
            <RouterLink
              :to="l.to"
              :aria-current="l.current ? 'page' : undefined"
              active-class=""
              exact-active-class=""
              class="inline-block rounded-full px-3.5 py-2.5 text-parchment transition-colors hover:bg-parchment/15 aria-[current=page]:bg-gold-light aria-[current=page]:text-navy"
              >{{ l.label }}</RouterLink
            >
          </li>
        </ul>
      </nav>
    </div>

    <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem] font-bold">
      <a
        v-if="profile.email"
        :href="`mailto:${profile.email}`"
        class="-my-2.5 py-2.5 break-all text-parchment underline decoration-gold-light/60 underline-offset-[0.3em] hover:text-gold-light"
        >{{ profile.email }}</a
      >
      <a
        v-if="profile.cv"
        :href="profile.cv"
        class="-my-2.5 py-2.5 whitespace-nowrap text-gold-light underline decoration-gold-light/60 underline-offset-[0.3em] hover:text-parchment"
        >{{ t.contact.links.cv }}</a
      >
      <a
        :href="profile.github"
        class="-my-2.5 hidden py-2.5 text-parchment underline decoration-gold-light/60 underline-offset-[0.3em] hover:text-gold-light sm:inline"
        >{{ t.contact.links.github }}</a
      >
      <LanguageSwitch />
    </div>
  </header>
</template>
