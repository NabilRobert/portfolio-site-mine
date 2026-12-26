<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { useHead } from '@unhead/vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import SkyBackdrop from '@/components/layout/SkyBackdrop.vue'

const { lang, t } = useLocale()
// The page's language and the site's name for link previews; each view sets
// its own title, description and addresses (usePageHead).
useHead(() => ({
  htmlAttrs: { lang: lang.value },
  meta: [{ property: 'og:site_name', content: t.value.meta.title }],
}))
</script>

<template>
  <SkyBackdrop />
  <a
    href="#main"
    class="eyebrow sr-only rounded bg-gold-light px-4 py-2 text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10"
    >{{ t.nav.skip }}</a
  >
  <SiteHeader />
  <main id="main" tabindex="-1" class="frame outline-none">
    <RouterView />
  </main>
  <SiteFooter />
</template>
