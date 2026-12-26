import { describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import { defineComponent, h } from 'vue'
import type { Component } from 'vue'
import type { VueWrapper } from '@vue/test-utils'
import { createAppRouter } from '../src/router'
import { useLocale } from '../src/composables/useLocale'
import { getProject, loadProjectDetails } from '../src/content'
import TextLink from '../src/components/ui/TextLink.vue'
import LanguageSwitch from '../src/components/ui/LanguageSwitch.vue'
import ProjectCard from '../src/components/ui/ProjectCard.vue'
import SiteHeader from '../src/components/layout/SiteHeader.vue'
import ProjectArticle from '../src/components/sections/ProjectArticle.vue'
import AboutSection from '../src/components/sections/AboutSection.vue'
import { profile } from '../src/content'
import ProjectView from '../src/views/ProjectView.vue'
import { createHead } from '@unhead/vue/client'

async function withRouter(
  component: Component,
  path = '/',
  props: Record<string, unknown> = {},
  slots: Record<string, string> = {},
) {
  const router = createAppRouter(createMemoryHistory())
  router.push(path)
  await router.isReady()
  const wrapper = mount(component, { props, slots, global: { plugins: [router] } })
  await flushPromises()
  return { wrapper, router }
}

describe('TextLink', () => {
  it('links within the site with `to`, without the outward arrow', async () => {
    const { wrapper } = await withRouter(TextLink, '/', { to: '/projects' }, { default: 'Go' })
    expect(wrapper.find('a').attributes('href')).toBe('/projects')
    expect(wrapper.text()).toBe('Go')
  })

  it('links out with `href`, with an arrow hidden from screen readers', async () => {
    const { wrapper } = await withRouter(TextLink, '/', { href: 'https://example.com' }, { default: 'Out' })
    expect(wrapper.find('a').attributes('href')).toBe('https://example.com')
    expect(wrapper.find('[aria-hidden="true"]').text()).toBe('↗')
  })
})

describe('LanguageSwitch', () => {
  it('offers the same page in each language and marks the current one', async () => {
    const { wrapper } = await withRouter(LanguageSwitch, '/ja/projects/pitstop')
    const links = wrapper.findAll('a')
    expect(links.map((a) => a.attributes('href'))).toEqual([
      '/projects/pitstop',
      '/ja/projects/pitstop',
      '/id/projects/pitstop',
    ])
    expect(links.map((a) => a.attributes('lang'))).toEqual(['en', 'ja', 'id'])
    expect(links.filter((a) => a.attributes('aria-current')).map((a) => a.text())).toEqual(['日本語'])
  })

  it('handles a language prefix typed in capitals, as the router does', async () => {
    const { wrapper } = await withRouter(LanguageSwitch, '/JA/projects/pitstop')
    expect(wrapper.findAll('a').map((a) => a.attributes('href'))).toEqual([
      '/projects/pitstop',
      '/ja/projects/pitstop',
      '/id/projects/pitstop',
    ])
  })

  it('does not stack prefixes on a page that was not found', async () => {
    const { wrapper } = await withRouter(LanguageSwitch, '/ja/nope')
    expect(wrapper.findAll('a').map((a) => a.attributes('href'))).toEqual(['/nope', '/ja/nope', '/id/nope'])
  })
})

describe('ProjectCard', () => {
  const project = getProject('ja', 'pitstop')
  if (!project) throw new Error('pitstop is missing')

  it('loads its cover straight away, and first, only when asked to', async () => {
    const eager = (await withRouter(ProjectCard, '/', { project, number: 1, eager: true })).wrapper.find('img')
    expect(eager.attributes('loading')).toBe('eager')
    expect(eager.attributes('fetchpriority')).toBe('high')
    const lazy = (await withRouter(ProjectCard, '/', { project, number: 2 })).wrapper.find('img')
    expect(lazy.attributes('loading')).toBe('lazy')
    expect(lazy.attributes('fetchpriority')).toBeUndefined()
  })

  it('links to the project in the current language and names it in a heading', async () => {
    const { wrapper } = await withRouter(ProjectCard, '/ja', { project, number: 3 })
    expect(wrapper.find('a').attributes('href')).toBe('/ja/projects/pitstop')
    expect(wrapper.find('h3').text()).toBe('Pitstop')
    expect(wrapper.text()).toContain('03')
  })

  it('keeps the cover decorative, since the caption names the project', async () => {
    const { wrapper } = await withRouter(ProjectCard, '/', { project, number: 1 })
    expect(wrapper.find('img').attributes('alt')).toBe('')
  })

  it('tags a draft, which is left out of production builds', async () => {
    const { wrapper } = await withRouter(ProjectCard, '/', { project: { ...project, draft: true }, number: 1 })
    expect(wrapper.text()).toContain('Draft, not published')
  })

  it('tags the featured project', async () => {
    const { wrapper } = await withRouter(ProjectCard, '/ja', { project: { ...project, featured: true }, number: 1 })
    expect(wrapper.text()).toContain('注目')
  })
})

describe('ProjectArticle', () => {
  it('shows the screenshots as a numbered tour, with title, alt text, walk-through and reduced-motion still', async () => {
    const project = getProject('id', 'mcp-backbone')
    if (!project) throw new Error('mcp-backbone is missing')
    const details = await loadProjectDetails('id', 'mcp-backbone')
    const { wrapper } = await withRouter(ProjectArticle, '/id/projects/mcp-backbone', { project, details })
    expect(wrapper.find('#screenshots-heading').text()).toBe('Tur singkat')
    const stops = wrapper.findAll('section[aria-labelledby="screenshots-heading"] ol > li')
    expect(stops).toHaveLength(details.screenshots.length)
    const first = stops[0]!
    expect(first.find('h3').text()).toContain('01')
    expect(first.find('h3').text()).toContain('Ajukan pertanyaan')
    expect(first.find('img').attributes('alt')).toBe(details.screenshots[0]?.alt)
    expect(first.find('p').text()).toContain('Claude Code')
    expect(first.find('source').attributes('media')).toBe('(prefers-reduced-motion: reduce)')
    expect(first.find('source').attributes('srcset')).toBe(details.screenshots[0]?.still)
    expect(first.find('h4').text()).toBe('Keterangan')
    expect(first.findAll('dt')).toHaveLength(details.screenshots[0]?.terms.length ?? -1)
    expect(first.find('dt').text()).toContain('MCP')
  })

  it('leaves the section out for a project without screenshots', async () => {
    const project = getProject('en', 'pitstop')
    if (!project) throw new Error('pitstop is missing')
    const details = { html: '', screenshots: [] }
    const { wrapper } = await withRouter(ProjectArticle, '/projects/pitstop', { project, details })
    expect(wrapper.find('#screenshots-heading').exists()).toBe(false)
  })
})

describe('ProjectView', () => {
  async function openProject(path: string, slug: string) {
    const router = createAppRouter(createMemoryHistory())
    router.push(path)
    await router.isReady()
    const wrapper = mount(ProjectView, { props: { slug }, global: { plugins: [router, createHead()] } })
    await flushPromises()
    return wrapper
  }

  it('fetches the write-up and tour in the page’s language and shows them', async () => {
    const wrapper = await openProject('/ja/projects/pitstop', 'pitstop')
    // The write-up is a separate file; under load it can take longer than one tick.
    await vi.waitFor(() => expect(wrapper.find('.prose-editorial').text()).toContain('Anna'))
    expect(wrapper.find('.prose-editorial').text()).toMatch(/[ぁ-んァ-ン]/)
    expect(wrapper.find('#screenshots-heading').text()).toBe('画面のご案内')
  })

  it('shows the not-found notice for an unknown project', async () => {
    const wrapper = await openProject('/projects/nope', 'nope')
    expect(wrapper.find('.prose-editorial').exists()).toBe(false)
  })
})

describe('SiteHeader', () => {
  it('leaves the h1 to the page and shows the wordmark only away from home', async () => {
    const home = await withRouter(SiteHeader, '/id')
    expect(home.wrapper.find('h1').exists()).toBe(false)
    expect(home.wrapper.text()).not.toContain('Muhammad Nabil Rinaldi')
    const other = await withRouter(SiteHeader, '/id/projects')
    expect(other.wrapper.find('h1').exists()).toBe(false)
    expect(other.wrapper.find('a[href="/id"]').text()).toContain('Muhammad Nabil Rinaldi')
  })

  it('marks "Work" as the current page on the project list', async () => {
    const { wrapper } = await withRouter(SiteHeader, '/projects')
    const current = wrapper.findAll('a[aria-current="page"]')
    expect(current.map((a) => a.text())).toEqual(['Work'])
  })
})

describe('AboutSection', () => {
  it("makes the author's name the h1 of the home page", async () => {
    const { wrapper } = await withRouter(AboutSection, '/ja')
    expect(wrapper.find('h1').text()).toContain('ナビル')
  })
})

describe('contact without scrolling', () => {
  it('puts the email address and the CV in the header on every page', async () => {
    const { wrapper } = await withRouter(SiteHeader, '/ja/projects')
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain(`mailto:${profile.email}`)
    expect(hrefs).toContain(profile.cv)
    expect(wrapper.text()).toContain(profile.email)
  })

  it('shows the email address itself in the About block, not just a label', async () => {
    const { wrapper } = await withRouter(AboutSection, '/')
    const email = wrapper.find(`a[href="mailto:${profile.email}"]`)
    expect(email.text()).toBe(profile.email)
    expect(wrapper.find(`a[href="${profile.cv}"]`).exists()).toBe(true)
  })
})

describe('useLocale', () => {
  const Probe = defineComponent({
    setup() {
      const l = useLocale()
      return () =>
        h(
          'pre',
          JSON.stringify({
            lang: l.lang.value,
            toProjects: l.localePath('/projects'),
            toJa: l.switchPath('ja'),
            toEn: l.switchPath('en'),
            toId: l.switchPath('id'),
          }),
        )
    },
  })
  const read = (wrapper: VueWrapper) => JSON.parse(wrapper.find('pre').text())

  it('reads the language from the path and keeps links in it', async () => {
    const { wrapper } = await withRouter(Probe, '/ja/projects/pitstop')
    expect(read(wrapper)).toEqual({
      lang: 'ja',
      toProjects: '/ja/projects',
      toJa: '/ja/projects/pitstop',
      toEn: '/projects/pitstop',
      toId: '/id/projects/pitstop',
    })
  })

  it('defaults to English at the root', async () => {
    const { wrapper } = await withRouter(Probe, '/')
    expect(read(wrapper)).toMatchObject({ lang: 'en', toProjects: '/projects', toJa: '/ja', toId: '/id' })
  })
})
