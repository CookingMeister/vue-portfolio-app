import { describe, it, expect, afterEach, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import ContactSection from '../ContactSection.vue'
import { contactLinks, websiteServices } from '@/data/site.js'

afterEach(() => vi.unstubAllGlobals())

describe('ContactSection', () => {
  it('renders the Contact heading', () => {
    const wrapper = mount(ContactSection)
    expect(wrapper.text()).toContain('Contact')
  })

  it('links to GitHub and LinkedIn', () => {
    const wrapper = mount(ContactSection)
    const github = wrapper.find('a[href="https://github.com/CookingMeister?tab=repositories"]')
    const linkedin = wrapper.find('a[href="https://www.linkedin.com/in/shawn-meister/"]')

    expect(github.exists()).toBe(true)
    expect(linkedin.exists()).toBe(true)

    // External links must not leak the opener window.
    for (const link of [github, linkedin]) {
      expect(link.attributes('target')).toBe('_blank')
      expect(link.attributes('rel')).toContain('noopener')
    }
  })

  it('offers an email link that stays in the same tab', () => {
    const wrapper = mount(ContactSection)
    const email = wrapper.find('a[href="mailto:hello@fullstackchef.dev"]')

    expect(email.text()).toContain('hello@fullstackchef.dev')
    expect(email.text()).not.toContain('opens in a new tab')
    expect(email.attributes('target')).toBeUndefined()
    expect(email.attributes('rel')).toBeUndefined()
  })

  it('copies the address on click, for visitors with no mail app', async () => {
    const writeText = vi.fn().mockResolvedValue()
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const wrapper = mount(ContactSection)
    expect(wrapper.find('[role="status"]').text()).toBe('')

    await wrapper.find('a[href^="mailto:"]').trigger('click')
    await flushPromises()

    expect(writeText).toHaveBeenCalledExactlyOnceWith('hello@fullstackchef.dev')
    expect(wrapper.find('a[href^="mailto:"]').text()).toContain('Address copied')
    expect(wrapper.find('[role="status"]').text()).toContain('copied')
  })

  it('claims nothing was copied when the clipboard is unavailable', async () => {
    vi.stubGlobal('navigator', {})
    const wrapper = mount(ContactSection)

    await wrapper.find('a[href^="mailto:"]').trigger('click')
    await flushPromises()

    expect(wrapper.text()).not.toContain('Address copied')
    expect(wrapper.find('[role="status"]').text()).toBe('')
  })

  it('leaves the clipboard alone when a web link is clicked', async () => {
    const writeText = vi.fn().mockResolvedValue()
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const wrapper = mount(ContactSection)

    await wrapper.find('a[href*="linkedin.com"]').trigger('click')
    await flushPromises()

    expect(writeText).not.toHaveBeenCalled()
  })

  it('puts LinkedIn first and labels each card by its action', () => {
    const wrapper = mount(ContactSection)
    const actions = wrapper.findAll('.contact-card__name').map((label) => label.text())

    expect(actions).toEqual([
      'Message me on LinkedIn',
      'Send me an email',
      'Browse my code on GitHub'
    ])
  })

  it('renders one card per configured contact link', () => {
    const wrapper = mount(ContactSection)
    expect(wrapper.findAll('a.contact-card')).toHaveLength(contactLinks.length)
  })

  it('announces the plain services heading, not the shell prompt or its comment', () => {
    const wrapper = mount(ContactSection)
    const heading = wrapper.find('.contact__services h2')

    expect(heading.find('.visually-hidden').text()).toBe('Website design and redesign')
    expect(heading.findAll('[aria-hidden="true"]').map((el) => el.text())).toEqual([
      '$ services --web',
      '# open for orders'
    ])
  })

  it('directs website enquiries to Sunbelt rather than personal social links', () => {
    const wrapper = mount(ContactSection)
    const services = wrapper.find('.contact__services')
    const link = services.find('a')

    expect(services.text()).toContain('Need a new website or a redesign? Get in touch with')
    expect(services.text()).toContain('to discuss your project.')
    expect(link.text()).toContain(websiteServices.name)
    expect(link.attributes('href')).toBe(websiteServices.url)
    expect(link.attributes('href')).toBe('https://www.sunbelt-plb.net/contact/')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toContain('noopener')
  })

  it('renders no message form', () => {
    const wrapper = mount(ContactSection)
    expect(wrapper.find('form').exists()).toBe(false)
    expect(wrapper.find('input[type="email"]').exists()).toBe(false)
  })
})
