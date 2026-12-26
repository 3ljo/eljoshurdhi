// The languages the home page is published in. English is the default and
// lives at '/'; every other language is a copy of the home page at '/<code>'.
// The trade landing pages stay in English.
export const LANGS = [
  { code: 'en', name: 'English', locale: 'en_US', path: '/' },
  { code: 'sq', name: 'Shqip', locale: 'sq_AL', path: '/sq' },
  { code: 'it', name: 'Italiano', locale: 'it_IT', path: '/it' },
  { code: 'de', name: 'Deutsch', locale: 'de_DE', path: '/de' },
  { code: 'fr', name: 'Français', locale: 'fr_FR', path: '/fr' },
  { code: 'es', name: 'Español', locale: 'es_ES', path: '/es' },
]

export const DEFAULT_LANG = 'en'
export const langCodes = LANGS.map(l => l.code)
export const langByCode = Object.fromEntries(LANGS.map(l => [l.code, l]))

// '/sq', '/sq/' or '/sq#faq' -> 'sq'; anything else is English.
export function langFromPath(pathname = '/') {
  const first = pathname.split('/')[1]?.replace(/\.html$/, '')
  return langCodes.includes(first) && first !== DEFAULT_LANG ? first : DEFAULT_LANG
}

// Where a language's home page lives, and how to link to a section on it.
export const homePath = code => langByCode[code]?.path ?? '/'
export const sectionHref = (code, id) => `${homePath(code)}#${id}`
