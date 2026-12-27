import { baseLanguage } from './languages'
import { chineseReadingOptions, readingLanguage } from './chineseEdition'
/**
 * Everything the reader chooses, and where they got to in each book.
 *
 * All of it stays on the device. Capacitor's Preferences plugin is used where
 * it exists (it maps to the native key store on a phone) and localStorage in a
 * browser, so the web and native builds behave the same.
 */
import { Preferences } from '@capacitor/preferences'
import type { LangCode, Place, ReadingSettings } from '../types'

const SETTINGS_KEY = 'bunko.settings.v1'
const PLACE_KEY = 'bunko.place.v1'
const UI_KEY = 'bunko.ui.v1'
const LIBRARY_KEY = 'bunko.library.v1'
export const LIBRARY_SORTS = ['recent', 'added', 'oldest', 'newest', 'title', 'author'] as const
export type LibrarySort = typeof LIBRARY_SORTS[number]

export async function loadLibrarySort(): Promise<LibrarySort> {
  const saved = await read<{ sort: LibrarySort }>(LIBRARY_KEY, { sort: 'recent' })
  return LIBRARY_SORTS.includes(saved.sort) ? saved.sort : 'recent'
}
export const saveLibrarySort = (sort: LibrarySort) => write(LIBRARY_KEY, { sort })

export const DEFAULT_SETTINGS: ReadingSettings = {
  langs: [],
  layout: 'interlinear',
  ruby: true,
  grammar: false,
  translationBubbles: true,
  fontScale: 1,
  interfaceScale: 1,
  rubyScale: 1,
  theme: 'system',
  serif: true,
}

async function read<T>(key: string, fallback: T): Promise<T> {
  try {
    const { value } = await Preferences.get({ key })
    if (!value) return fallback
    return { ...fallback, ...(JSON.parse(value) as object) } as T
  } catch {
    return fallback
  }
}

async function write(key: string, value: unknown): Promise<void> {
  try {
    await Preferences.set({ key, value: JSON.stringify(value) })
  } catch {
    // A private window with storage blocked: the session still works.
  }
}

export function normalizeSettings(value: ReadingSettings): ReadingSettings {
  const scale = (number: unknown, low: number, high: number) => typeof number === 'number' && Number.isFinite(number) ? Math.min(high, Math.max(low, number)) : 1
  return { ...DEFAULT_SETTINGS, ...value,
    langs: Array.isArray(value.langs) ? [...new Set(value.langs.filter(lang => typeof lang === 'string' && /^[A-Za-z][A-Za-z0-9_-]{0,34}$/.test(lang)))].slice(0, 20) : [],
    layout: ['source','interlinear','paired'].includes(value.layout) ? value.layout : DEFAULT_SETTINGS.layout,
    theme: ['paper','night','system'].includes(value.theme) ? value.theme : DEFAULT_SETTINGS.theme,
    ruby: typeof value.ruby === 'boolean' ? value.ruby : DEFAULT_SETTINGS.ruby,
    grammar: typeof value.grammar === 'boolean' ? value.grammar : DEFAULT_SETTINGS.grammar,
    serif: typeof value.serif === 'boolean' ? value.serif : DEFAULT_SETTINGS.serif,
    translationBubbles: typeof value.translationBubbles === 'boolean' ? value.translationBubbles : DEFAULT_SETTINGS.translationBubbles,
    fontScale: scale(value.fontScale, .85, 2.5), rubyScale: scale(value.rubyScale, .7, 1.8), interfaceScale: scale(value.interfaceScale, 1, 1.5),
  }
}
export const loadSettings = async () => normalizeSettings(await read<ReadingSettings>(SETTINGS_KEY, DEFAULT_SETTINGS))
export const saveSettings = (settings: ReadingSettings) => write(SETTINGS_KEY, normalizeSettings(settings))

export async function loadPlaces(): Promise<Record<string, Place>> {
  try {
    const { value } = await Preferences.get({ key: PLACE_KEY })
    return value ? (JSON.parse(value) as Record<string, Place>) : {}
  } catch {
    return {}
  }
}

// Sequential writes keep rapid chapter changes from overwriting another book's
// bookmark while native Preferences is still finishing the previous write.
let placeWrite: Promise<unknown> = Promise.resolve()
export function savePlace(bookId: string, place: Place): Promise<Record<string, Place>> {
  const operation = placeWrite.then(async () => {
    const places = await loadPlaces()
    const next = { ...places, [bookId]: place }
    await write(PLACE_KEY, next)
    return next
  })
  placeWrite = operation.catch(() => {})
  return operation
}

export interface UIState {
  language: 'en' | 'zh-Hans' | 'zh-Hant' | 'ja'
}

/** Guess the interface language from the device before the reader ever picks one. */
export function detectUILanguage(): UIState['language'] {
  const tags = typeof navigator === 'undefined' ? [] : [navigator.language, ...(navigator.languages ?? [])]
  for (const tag of tags) {
    const lower = (tag || '').toLowerCase()
    if (lower.startsWith('ja')) return 'ja'
    if (lower.startsWith('zh')) {
      return /hant|tw|hk|mo/.test(lower) ? 'zh-Hant' : 'zh-Hans'
    }
  }
  return 'en'
}

export const loadUI = () => read<UIState>(UI_KEY, { language: detectUILanguage() })
export const saveUI = (state: UIState) => write(UI_KEY, state)

/**
 * Which languages to show when a book is opened for the first time.
 *
 * The source language is never optional, and one gloss in the reader's own
 * language is a better first impression than all four lines at once.
 */
export function defaultLangsFor(bookLangs: LangCode[], ui: UIState['language']): LangCode[] {
  const available = chineseReadingOptions(bookLangs)
  const primary = bookLangs[0]
  if (!primary) return []
  if ((ui === 'zh-Hant' || ui === 'zh-Hans') && baseLanguage(primary) === 'zh' && primary !== 'wenyan') {
    const local = readingLanguage(ui, bookLangs)
    if (available.includes(local)) return [local]
  }
  const preference: LangCode[] =
    ui === 'ja' ? ['ja', 'ja_modern'] : ui === 'en' ? ['en'] : [readingLanguage(ui, bookLangs)]
  const gloss = preference.find((lang) => available.includes(lang) && lang !== primary)
    ?? bookLangs.find(lang => lang !== primary && baseLanguage(lang) === baseLanguage(ui))
  return gloss ? [primary, gloss] : [primary]
}
