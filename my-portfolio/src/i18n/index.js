// Languages: which one the page is in, its words, and the site content in it.
//
// Components call useContent() and get everything already in the page's
// language: c.ui (buttons, headings, form labels), c.services, c.work,
// c.packages, c.faqs and so on. English comes from src/lib/siteConfig.js and
// src/i18n/en.js; another language file only replaces the text, so links,
// photos and order always stay in step with the English site.
import { createContext, useContext } from 'react'
import * as cfg from '../lib/siteConfig'
import de from './de'
import en from './en'
import es from './es'
import fr from './fr'
import it from './it'
import { DEFAULT_LANG, sectionHref } from './langs'
import sq from './sq'

const DICTS = { en, sq, it, de, fr, es }

export const LangContext = createContext(DEFAULT_LANG)
export const useLang = () => useContext(LangContext)

// fmt('Ask about {name}', { name: 'Growth' }) -> 'Ask about Growth'
export const fmt = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? '')

const NAV = [
  ['services', 'services'],
  ['work', 'work'],
  ['how', 'how-it-works'],
  ['packages', 'packages'],
  ['faq', 'faq'],
]

const cache = {}

export function contentFor(lang) {
  if (cache[lang]) return cache[lang]
  const dict = DICTS[lang] ?? en
  const ui = { ...en.ui, ...dict.ui, nav: { ...en.ui.nav, ...dict.ui?.nav } }
  const tr = dict.content ?? {}

  const content = {
    lang,
    ui,
    meta: { ...en.meta, ...dict.meta },
    navLinks: NAV.map(([key, id]) => ({ label: ui.nav[key], href: sectionHref(lang, id) })),
    contactLink: { label: ui.nav.contact, href: sectionHref(lang, 'contact') },
    hero: { ...cfg.hero, ...tr.hero },
    heroTags: tr.heroTags ?? ['Websites', 'Social media', 'Ads', 'Automation'],
    services: cfg.services.map(item => ({ ...item, ...tr.services?.[item.slug] })),
    clientTypes: cfg.clientTypes.map((item, i) => ({ ...item, title: tr.clientTypes?.[i] ?? item.title })),
    work: cfg.work.map(item => ({
      ...item,
      note: item.note === en.ui.workNoteTemplate ? ui.workNoteTemplate : item.note,
      ...tr.work?.[item.slug],
    })),
    videoAds: cfg.videoAds.map(ad => ({ ...ad, about: tr.videoAds?.[ad.slug] ?? ad.about })),
    processSteps: tr.processSteps ?? cfg.processSteps,
    packages: cfg.packages.map(pkg => ({ ...pkg, ...tr.packages?.[pkg.slug] })),
    faqs: tr.faqs ?? cfg.faqs,
    // The value stays English: it is what lands in Eljo's inbox.
    businessTypes: cfg.businessTypes.map((value, i) => ({ value, label: tr.businessTypes?.[i] ?? value })),
    packageOptions: [
      ...cfg.packages.map(pkg => ({ value: pkg.slug, label: fmt(ui.packageOption, { name: pkg.name }) })),
      { value: 'custom', label: ui.packageCustom },
      { value: 'not-sure', label: ui.packageNotSure },
    ],
  }
  cache[lang] = content
  return content
}

export const useContent = () => contentFor(useLang())
