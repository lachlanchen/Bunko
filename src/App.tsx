import { ChapterRow } from './components/ChapterRow'
import {readerComfortCopy} from './components/readerComfortCopy'
import {bookIdFromLink} from './lib/bookLink'
import {observeForegroundUse} from './lib/activityRewards'
import {App as CapacitorApp} from '@capacitor/app'
import {Capacitor} from '@capacitor/core'
import {ReadingShare} from './components/ReadingShare'
import { bookDisplayTitle } from './lib/localizedBook'
import { chineseReadingOptions, selectedReadingLanguages } from './lib/chineseEdition'
import { bookShareURL } from './lib/bookShare'
import {SharedAccount} from './components/SharedAccount'
import { htmlLanguage, languageDirection } from './lib/languages'
import { BUNKO_LEGAL_API } from './lib/serviceOrigins'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Paperclip as PaperclipIcon, Sparkles, BookOpen, Check, Download, Settings, RefreshCw, Search, Trash2 } from 'lucide-react'
import type { BookMeta, BookRow, Place, ReaderIndex, ReadingSettings } from './types'
import { copies, languageName, uiLanguageNames, type UILanguage } from './i18n'
import {
  cachedBookCounts,
  subscribeIndex,
  downloadBook,
  downloadedChapterCount,
  issueUrl,
  loadIndex,
  loadMeta,
  removeBook,
  storageEstimate,
} from './lib/library'
import {
  DEFAULT_SETTINGS,
  defaultLangsFor,
  loadPlaces,
  loadSettings,
  loadUI,
  savePlace,
  saveSettings,
  saveUI,
  loadLibrarySort, saveLibrarySort, LIBRARY_SORTS, type LibrarySort,
} from './lib/settings'
import { BookYear, LibraryYears } from './components/YearFilter'
import { matchesYear, type YearFilter } from './lib/bookYear'
import { orderBooks } from './lib/libraryOrder'
import { DocumentAgent } from './components/DocumentAgent'
import { BookCompanion } from './components/BookCompanion'
import { companionReference, referenceKey, type BookCompanionContext, type BookReference } from './lib/bookCompanion'
import { currentUser } from './lib/discussions'
import { TranslationRequest } from './components/TranslationRequest'
import { BookExport } from './components/BookExport'
import { epubCopy } from './lib/epubCopy'
import { Sheet } from './components/Sheet'
import { LanguageChoices } from './components/LanguageChoices'
import { CloudPlans } from './components/CloudPlans'
import { cloudCopy } from './components/cloudCopy'
import { agentCopy } from './components/agentCopy'
import { Reader } from './components/Reader'
import { Cover } from './components/Cover'
import { MobileStorePrompt, StoreLinks } from './components/MobileStorePrompt'
import { useBackAction, useBackNavigation } from './lib/backNavigation'
import { Line } from './components/Line'
import { UpdatePrompt, UpdateSettings } from './components/UpdatePrompt'
import { useUpdates, type Updates } from './lib/updateService'

type View = 'library' | 'book' | 'reader' | 'agent' | 'book-agent' | 'cloud'
type Filter = 'all' | 'chinese' | 'japanese' | 'world' | 'physics' | 'learning' | 'finance' | 'travel' | 'device'

/** Which shelf a book belongs on, from its id and mode. */
function categoryOf(book: BookRow): Filter {
  if ((book as BookRow & { cat?: string }).cat) {
    return (book as BookRow & { cat?: string }).cat as Filter
  }
  if (book.mode.startsWith('quadrilingual') || book.mode === 'wenyan_ja_zh') return 'chinese'
  return 'world'
}

export default function App() {
  useEffect(observeForegroundUse,[])
  const [ui, setUI] = useState<UILanguage>('en')
  const [exportOpen, setExportOpen] = useState(false)
  const [settings, setSettings] = useState<ReadingSettings>(DEFAULT_SETTINGS)
  const [index, setIndex] = useState<ReaderIndex | null>(null)
  const [indexError, setIndexError] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const [bookError, setBookError] = useState('')
  const [view, setView] = useState<View>(() => ['success', 'cancel', 'return'].includes(new URLSearchParams(window.location.search).get('billing') ?? '') ? 'cloud' : 'library')
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [yearFilter, setYearFilter] = useState<YearFilter>('all')
  const [librarySort, setLibrarySort] = useState<LibrarySort>('recent')
  const [meta, setMeta] = useState<BookMeta | null>(null)
  const [places, setPlaces] = useState<Record<string, Place>>({})
  const [chapterIndex, setChapterIndex] = useState(0)
  const [generalReturn, setGeneralReturn] = useState<'library' | 'book-agent'>('library')
  const [companionPeek, setCompanionPeek] = useState(false)
  const [peekPlace, setPeekPlace] = useState<Place | null>(null)
  const [referenceQuote, setReferenceQuote] = useState('')
  const [referenceLanguage, setReferenceLanguage] = useState('')
  const [companionContext, setCompanionContext] = useState<BookCompanionContext | null>(null)
  const [onDevice, setOnDevice] = useState<Record<string, number>>({})
  const [downloading, setDownloading] = useState<{ id: string; done: number; total: number } | null>(null)
  const [showChapters, setShowChapters] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [storage, setStorage] = useState<{ usage: number; quota: number } | null>(null)
  const [request, setRequest] = useState('')
  const downloadRef = useRef<AbortController | null>(null)
  const linkedBookOpened = useRef(false)
  const readingVisit = useRef<string | null>(null)
  const copy = copies[ui]
  const librarySearch = useRef<HTMLInputElement>(null)
  const updates = useUpdates()
  const checkForUpdates = updates.check
  const canReload = view !== 'reader' && !downloading && !request.trim()
  useBackNavigation()
  useBackAction(() => setView(view === 'reader' ? (companionPeek ? 'book-agent' : 'book') : 'library'), view !== 'library')
  useBackAction(() => { if (exportOpen) setExportOpen(false); else if (showSettings) setShowSettings(false); else setShowChapters(false) }, exportOpen || showSettings || showChapters, 40)
  useEffect(() => { if (view !== 'reader') readingVisit.current = null }, [view])

  useEffect(() => {
    void (async () => {
      const [uiState, saved, savedPlaces, sort] = await Promise.all([loadUI(), loadSettings(), loadPlaces(), loadLibrarySort()])
      setUI(uiState.language)
      setSettings(saved)
      setPlaces(savedPlaces)
      setLibrarySort(sort)
    })()
    const unsubscribe = subscribeIndex(setIndex)
    loadIndex()
      .then(setIndex)
      .catch((error: unknown) => setIndexError(error instanceof Error ? error.message : String(error)))
    void storageEstimate().then(setStorage)
    const refresh = () => {
      if (document.visibilityState !== 'hidden') void loadIndex({ refresh: true }).catch(() => {})
    }
    window.addEventListener('online', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      unsubscribe()
      window.removeEventListener('online', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  useEffect(() => {
    if (index) void cachedBookCounts(index.books).then(setOnDevice)
  }, [index])

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    const apply = () => {
      document.documentElement.dataset.theme = settings.theme === 'night' || (settings.theme === 'system' && media?.matches) ? 'night' : 'paper'
    }
    apply()
    media?.addEventListener('change', apply)
    return () => media?.removeEventListener('change', apply)
  }, [settings.theme])

  useEffect(() => {
    document.documentElement.style.setProperty('--ui-scale', String(settings.interfaceScale ?? 1))
    return () => { document.documentElement.style.removeProperty('--ui-scale') }
  }, [settings.interfaceScale])

  const update = useCallback((patch: Partial<ReadingSettings>) => {
    setSettings((current) => {
      const next = { ...current, ...patch }
      void saveSettings(next)
      return next
    })
  }, [])

  const shelf = useMemo(() => {
    const all = index?.books ?? []
    const text = query.trim().toLowerCase()
    return all.filter((book) => {
      if (filter === 'device' && !onDevice[book.id]) return false
      if (filter !== 'all' && filter !== 'device' && categoryOf(book) !== filter) return false
      if (!text) return true
      const haystack = [book.id, book.author, ...Object.values(book.title), bookDisplayTitle(book, ui).text].join(' ').toLowerCase()
      return haystack.includes(text)
    })
  }, [index, filter, query, onDevice, ui])

  const books = useMemo(() => orderBooks(
    shelf.filter(book => matchesYear(book, yearFilter)), librarySort, places, ui,
  ), [shelf, yearFilter, librarySort, places, ui])

  const openBook = useCallback(
    async (book: BookRow) => {
      setView('book')
      setMeta(null)
      setBookError('')
      let loaded: BookMeta
      try { loaded = await loadMeta(book.id) } catch { setBookError(copy.offlineError); return }
      setMeta(loaded)
      const count = await downloadedChapterCount(loaded)
      setOnDevice((current) => ({ ...current, [loaded.id]: count }))
      setSettings((current) => {
        if (selectedReadingLanguages(current.langs, loaded.langs).length) return current
        const next = { ...current, langs: defaultLangsFor(loaded.langs, ui) }
        void saveSettings(next)
        return next
      })
    },
    [ui, copy.offlineError],
  )

  useEffect(() => {
    if (!index || linkedBookOpened.current) return
    const id = new URLSearchParams(window.location.search).get('book')
    if (!id) return
    const book = index.books.find((row) => row.id === id)
    if (!book) return
    linkedBookOpened.current = true
    queueMicrotask(() => { void openBook(book) })
  }, [index, openBook])

  const launchLinkChecked=useRef(false)
  useEffect(() => {
    if (!index) return
    const openLink = (value: string) => {const id=bookIdFromLink(value);if(!id)return;const book=index.books.find(b=>b.id===id);if(book)void openBook(book)}
    const receive=(event:Event)=>{const value=(event as CustomEvent<string>).detail;if(typeof value==='string'){delete window.__BUNKO_BOOK_LINK__;openLink(value)}}
    window.addEventListener('bunko-open-book',receive)
    if(window.__BUNKO_BOOK_LINK__) {openLink(window.__BUNKO_BOOK_LINK__);delete window.__BUNKO_BOOK_LINK__}
    const subscription=Capacitor.isNativePlatform()?CapacitorApp.addListener('appUrlOpen',event=>openLink(event.url)):null
    if(Capacitor.isNativePlatform()&&!launchLinkChecked.current){launchLinkChecked.current=true;void CapacitorApp.getLaunchUrl().then(result=>{if(result)openLink(result.url)})}
    return()=>{window.removeEventListener('bunko-open-book',receive);void subscription?.then(s=>s.remove())}
  }, [index,openBook])

  const startReading = useCallback(
    (fromStart: boolean) => {
      if (!meta) return
      const place = places[meta.id]
      setChapterIndex(fromStart || !place ? 0 : Math.min(place.chapter, meta.chapters.length - 1))
      setView('reader')
    },
    [meta, places],
  )

  const readAvailableTranslation = useCallback((language: string) => {
    if (!meta || !chineseReadingOptions(meta.langs).includes(language)) return
    update({ langs: [language], layout: 'interlinear' })
    setShowSettings(false)
    if (view !== 'reader') startReading(false)
  }, [meta, update, view, startReading])

  const runDownload = useCallback(async () => {
    if (!meta) return
    downloadRef.current?.abort()
    const controller = new AbortController()
    downloadRef.current = controller
    setBookError('')
    setDownloading({ id: meta.id, done: 0, total: meta.chapters.length })
    try {
      await downloadBook(
        meta.id,
        (done, total) => setDownloading({ id: meta.id, done, total }),
        controller.signal,
      )
      setOnDevice((current) => ({ ...current, [meta.id]: meta.chapters.length }))
      void storageEstimate().then(setStorage)
    } catch {
      if (!controller.signal.aborted) setBookError(copy.offlineError)
      const count = await downloadedChapterCount(meta)
      setOnDevice((current) => ({ ...current, [meta.id]: count }))
    } finally {
      setDownloading(null)
    }
  }, [meta, copy.offlineError])

  const handlePlace = useCallback(
    (paragraph: number) => {
      if (!meta) return
      const place = { chapter: chapterIndex, paragraph, lastReadAt: Date.now() }
      if (companionPeek) { setPeekPlace(place); return }
      const sameVisit = readingVisit.current === meta.id
      readingVisit.current = meta.id
      setPlaces((current) => {
        const existing = current[meta.id]
        if (sameVisit && existing && existing.chapter === place.chapter && existing.paragraph === place.paragraph) {
          return current
        }
        void savePlace(meta.id, place)
        return { ...current, [meta.id]: place }
      })
    },
    [meta, chapterIndex, companionPeek],
  )

  const goToChapter = useCallback((next: number) => {
    if (!meta || next < 0 || next >= meta.chapters.length) return
    const place = { chapter: next, paragraph: 0, lastReadAt: Date.now() }
    setChapterIndex(next)
    if (companionPeek) { setPeekPlace(place); return }
    setPlaces((current) => ({ ...current, [meta.id]: place }))
    void savePlace(meta.id, place)
  }, [meta, companionPeek])

  // The macOS shell sends menu commands; the same reader remains responsible
  // for navigation, settings and their on-device persistence.
  useEffect(() => {
    const command = (event: Event) => {
      switch ((event as CustomEvent<{ command: string }>).detail?.command) {
        case 'settings': setExportOpen(false); setShowSettings(true); break
        case 'check-updates': setShowSettings(true); void checkForUpdates(true); break
        case 'library': setView('library'); setShowChapters(false); setShowSettings(false); setExportOpen(false); break
        case 'search':
          setView('library'); setShowChapters(false); setShowSettings(false); setExportOpen(false)
          requestAnimationFrame(() => librarySearch.current?.focus())
          break
        case 'larger-text': update({ fontScale: Math.min(1.6, +(settings.fontScale + 0.05).toFixed(2)) }); break
        case 'smaller-text': update({ fontScale: Math.max(0.85, +(settings.fontScale - 0.05).toFixed(2)) }); break
        case 'reset-text': update({ fontScale: 1 }); break
        case 'chapters': if (view === 'reader') setShowChapters(true); break
        case 'next-chapter':
          if (view === 'reader') goToChapter(chapterIndex + 1)
          break
        case 'previous-chapter':
          if (view === 'reader') goToChapter(chapterIndex - 1)
          break
      }
    }
    window.addEventListener('bunko-command', command)
    return () => window.removeEventListener('bunko-command', command)
  }, [view, chapterIndex, settings.fontScale, update, goToChapter, checkForUpdates])

  const openExport = () => { setShowSettings(false); setExportOpen(true) }
  const exportSheet = exportOpen && meta && <BookExport key={meta.id} book={meta} settings={settings} ui={ui} onClose={() => setExportOpen(false)} />
  const settingsSheet = showSettings && <SettingsSheet
    copy={copy} ui={ui} settings={settings} book={view === 'book' || view === 'reader' ? meta : null}
    onUI={(next) => { setUI(next); void saveUI({ language: next }) }}
    onChange={update} onClose={() => setShowSettings(false)} onRead={readAvailableTranslation} storage={storage}
    request={request} setRequest={setRequest}
    updates={updates} canReload={canReload} onExport={openExport}
    onCloud={() => { setShowSettings(false); setView('cloud') }}
  />

  if (view === 'book-agent' && companionContext) return <BookCompanion context={companionContext} ui={ui}
    onBack={() => { setCompanionPeek(false); setPeekPlace(null); setReferenceQuote(''); setMeta(companionContext.meta); setChapterIndex(companionContext.chapter); setPlaces(current => ({ ...current, [companionContext.meta.id]: { ...current[companionContext.meta.id], chapter: companionContext.chapter, paragraph: companionContext.paragraph } })); setView(companionContext.returnTo) }}
    onGeneral={() => { setGeneralReturn(companionContext.returnTo === 'agent' ? 'library' : 'book-agent'); setView('agent') }}
    onRead={(paragraph, reference?: BookReference, quote?: string) => {
      const open = async () => {
        const nextMeta = reference && reference.id !== companionContext.meta.id ? await loadMeta(reference.id) : companionContext.meta
        const place = { chapter: reference?.chapter ?? companionContext.chapter, paragraph }
        if (reference && nextMeta.chapters[place.chapter]?.file !== reference.file) throw new Error('This edition changed. Reopen its reference.')
        setMeta(nextMeta); setChapterIndex(place.chapter); setReferenceQuote(quote || ''); setReferenceLanguage(reference?.language || companionContext.language)
        setPeekPlace(place)
        setCompanionPeek(true); setView('reader')
      }
      void open().catch((error: Error) => { setBookError(error.message); setView('book') })
    }} />
  if (view === 'agent') return <DocumentAgent ui={ui} onBack={() => setView(generalReturn)} onBook={(reference, book, draft) => {
    const next: BookCompanionContext = { meta: book, chapter: reference.chapter, paragraph: reference.paragraph, language: reference.language, quote: reference.quote, scope: reference.scope, returnTo: 'agent' }
    const ref = companionReference(next, ui, reference.scope)
    try { sessionStorage.setItem(`bunko-book-draft:${currentUser()?.id || 'guest'}:${referenceKey(ref)}`, draft) } catch { /* Reference navigation still works without storage. */ }
    setGeneralReturn('library'); setCompanionContext(next); setCompanionPeek(false); setView('book-agent')
  }} />
  if (view === 'cloud') return <CloudPlans ui={ui} onBack={() => {
    const url = new URL(window.location.href)
    url.searchParams.delete('billing')
    window.history.replaceState(null, '', url)
    setView('library')
  }} />

  if (view === 'reader' && meta) {
    return (
      <>
        <Reader
          meta={meta}
          cover={index?.books.find(book => book.id === meta.id)?.cover}
          chapterIndex={chapterIndex}
          settings={companionPeek && referenceLanguage ? { ...settings, langs: [referenceLanguage, ...settings.langs.filter(l => l !== referenceLanguage)] } : settings}
          copy={copy}
          ui={ui}
          startParagraph={companionPeek && peekPlace?.chapter === chapterIndex ? peekPlace.paragraph : places[meta.id]?.chapter === chapterIndex ? (places[meta.id]?.paragraph ?? 0) : 0}
          onChapter={goToChapter}
          onPlace={handlePlace}
          onOpenChapters={() => setShowChapters(true)}
          onOpenSettings={() => setShowSettings(true)}
          highlightQuote={referenceQuote}
          onCompanion={(paragraph, language, quote) => {
            if (companionPeek && !quote) { setView('book-agent'); return }
            setCompanionPeek(false); setReferenceQuote('')
            handlePlace(paragraph)
            setCompanionContext({ meta, chapter: chapterIndex, paragraph, language, quote, returnTo: 'reader' })
            setView('book-agent')
          }}
          onBack={() => setView(companionPeek ? 'book-agent' : 'book')}
          backLabel={copy.back}
          overlayOpen={showChapters || showSettings || exportOpen}
        />
        {showChapters && (
          <Sheet title={copy.chapterList} onClose={() => setShowChapters(false)} closeLabel={copy.close}>
            <ol className="chapter-list">
              {meta.chapters.map((chapter, position) => (
                <ChapterRow key={chapter.file} chapter={chapter} primary={meta.primary} ui={ui} active={position === chapterIndex} onRead={() => { goToChapter(position); setShowChapters(false) }} />
              ))}
            </ol>
          </Sheet>
        )}
        {settingsSheet}
        {exportSheet}
      </>
    )
  }

  if (view === 'book') {
    const heading = meta ? bookDisplayTitle(meta, ui) : undefined
    const row = index?.books.find((book) => book.id === meta?.id)
    return (
      <main className="page-shell">
        <UpdatePrompt ui={ui} updates={updates} canReload={canReload} />
        <MobileStorePrompt copy={copy} />
        {settingsSheet}
        {exportSheet}
        <nav className="book-toolbar">
          <button className="link-back" type="button" onClick={() => setView('library')}>
            ← {copy.library}
          </button>
          <button className="icon" type="button" disabled={!meta} onClick={() => setShowSettings(true)} aria-label={copy.settings}>
            <Settings size={20} />
          </button>
        </nav>
        {!meta && <p className={`notice${bookError ? ' error' : ''}`}>{bookError || `${copy.loading}…`}</p>}
        {meta && bookError && <p className="notice error" role="status">{bookError}</p>}
        {meta && row && heading && (
          <>
            <section className="book-hero">
              <Cover book={row} />
              <div>
                <h1 lang={htmlLanguage(heading.lang)} dir={languageDirection(heading.lang)}>{heading.text}</h1>
                <p className="book-alt">
                  {meta.langs
                    .filter((lang) => lang === meta.primary && meta.titleText[lang] && meta.titleText[lang] !== heading.text)
                    .map((lang) => <bdi key={lang} lang={htmlLanguage(lang)} dir={languageDirection(lang)}>{meta.titleText[lang]}</bdi>)}
                </p>
                {meta.author?.name && <p className="book-author">{meta.author.name}</p>}
                <p className="book-facts">
                  <BookYear book={row} copy={copy} />{meta.chapters.length} {copy.chapters} · {meta.paras.toLocaleString()} {copy.paragraphs} ·{' '}
                  {(meta.bytes / 1e6).toFixed(1)} MB
                </p>
                <p className="book-langs">
                  {chineseReadingOptions(meta.langs).map((lang) => (
                    <span key={lang} className="pill">
                      {languageName(lang, ui)}
                    </span>
                  ))}
                </p>
              </div>
            </section>

            <div className="actions">
              <button type="button" onClick={openExport}><Download size={16} />{epubCopy[ui].title}</button>
              <ReadingShare ui={ui} title={heading.text} titleLanguage={heading.lang} author={row.author} cover={row.cover} url={bookShareURL(meta.id, ui)} />
              <button type="button" className="primary" onClick={() => startReading(!places[meta.id])}>
                <BookOpen size={17} /> {places[meta.id] ? copy.continueReading : copy.start}
              </button>
              <button type="button" onClick={() => {
                const place = places[meta.id] || { chapter: 0, paragraph: 0 }
                setChapterIndex(place.chapter)
                setCompanionContext({ meta, ...place, language: settings.langs.find(lang => meta.langs.includes(lang)) || meta.primary, returnTo: 'book' })
                setView('book-agent')
              }}><Sparkles size={17} />{agentCopy[ui].name}</button>
              {downloading?.id === meta.id ? (
                <button type="button" onClick={() => downloadRef.current?.abort()}>
                  {copy.downloading} {downloading.done}/{downloading.total}
                </button>
              ) : onDevice[meta.id] === meta.chapters.length ? (
                <button
                  type="button"
                  onClick={async () => {
                    if (!window.confirm(copy.removeConfirm)) return
                    await removeBook(meta.id)
                    setOnDevice((current) => ({ ...current, [meta.id]: 0 }))
                    void storageEstimate().then(setStorage)
                  }}
                >
                  <Trash2 size={16} /> {copy.remove}
                </button>
              ) : (
                <button type="button" onClick={runDownload}>
                  <Download size={16} /> {copy.download}
                </button>
              )}
            </div>
            {onDevice[meta.id] === meta.chapters.length && (
              <p className="ready">
                <Check size={15} /> {copy.offlineReady}
              </p>
            )}

            <TranslationRequest key={meta.id} ui={ui} book={meta} onRead={readAvailableTranslation} />
            <ol className="chapter-list flat">
              {meta.chapters.map((chapter, position) => (
                <ChapterRow key={chapter.file} chapter={chapter} primary={meta.primary} ui={ui} onRead={() => { goToChapter(position); setView('reader') }} />
              ))}
            </ol>
          </>
        )}
      </main>
    )
  }

  return (
    <main className="page-shell">
      <header className="masthead">
        <h1>{copy.appName}</h1>
        <div className="library-tools">
          <select className="theme-select" aria-label={copy.theme} value={settings.theme} onChange={(event) => update({ theme: event.target.value as ReadingSettings['theme'] })}>
            <option value="paper">☀ {copy.themePaper}</option>
            <option value="night">☾ {copy.themeNight}</option>
            <option value="system">◐ {copy.themeSystem}</option>
          </select>
          <button type="button" className="icon" onClick={() => setShowSettings(true)} aria-label={copy.settings}>
            <Settings size={18} />
          </button>
        </div>
        <p>{copy.tagline}</p>
      </header>

      <UpdatePrompt ui={ui} updates={updates} canReload={canReload} />
      <MobileStorePrompt copy={copy} />

      <button type="button" className="companion-entry" onClick={() => { setGeneralReturn('library'); setView('agent') }}><Sparkles size={19} /><span><strong>{agentCopy[ui].name}</strong><small>{agentCopy[ui].hint}</small></span><PaperclipIcon /></button>

      <div className="search">
        <Search size={16} />
        <input
          ref={librarySearch}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={copy.searchPlaceholder}
          aria-label={copy.search}
        />
      </div>

      <nav className="chips library-chips" aria-label={copy.library}>
        {(['all', 'chinese', 'japanese', 'world', 'physics', 'learning', 'finance', 'travel', 'device'] as Filter[]).map((key) => (
          <button
            key={key}
            type="button"
            className={filter === key ? 'active' : ''}
            onClick={() => setFilter(key)}
          >
            {key === 'all' ? copy.allLanguages : key === 'device' ? copy.onDevice : copy[key]}
          </button>
        ))}
      </nav>

      {indexError && !index && (
        <p className="notice error">
          {copy.offlineError}
          <small>{indexError}</small>
        </p>
      )}
      {!index && !indexError && <p className="notice">{copy.loading}…</p>}

      {index && <div className="library-status" data-large={(settings.interfaceScale ?? 1) > 1.15}>
        <span aria-live="polite">{books.length} {books.length === 1 && ui === 'en' ? 'book' : copy.books}</span>
        <LibraryYears books={shelf} copy={copy} value={yearFilter} onChange={setYearFilter} />
        <select className="library-sort" aria-label={copy.sortBooks} value={librarySort} onChange={event => {
          const sort = event.target.value as LibrarySort
          setLibrarySort(sort); void saveLibrarySort(sort)
        }}>{LIBRARY_SORTS.map(sort => <option key={sort} value={sort}>{copy.librarySort[sort]}</option>)}</select>
        <button type="button" aria-label={copy.refreshLibrary} title={copy.refreshLibrary} disabled={refreshing} onClick={async () => {
          setRefreshing(true)
          try { setIndex(await loadIndex({ refresh: true })) } finally { setRefreshing(false) }
        }}><RefreshCw size={16} className={refreshing ? 'spinning' : ''} /></button>
      </div>}
      <section className="grid">
        {books.map((book) => {
          const title = bookDisplayTitle(book, ui)
          return (
          <button key={book.id} data-book-id={book.id} type="button" className="card" onClick={() => void openBook(book)}>
            <Cover book={book} />
            <strong lang={htmlLanguage(title.lang)} dir={languageDirection(title.lang)}>{title.text}</strong>
            <small>{book.author}</small>
            <em>
              <BookYear book={book} copy={copy} showUndated={librarySort === 'oldest' || librarySort === 'newest'} />
              {book.chapters} {copy.chapters}
              {onDevice[book.id] ? ` · ${copy.downloaded}` : ''}
            </em>
          </button>
          )
        })}
      </section>
      {index && !books.length && <p className="notice">{copy.noResults}
        {yearFilter !== 'all' && <button className="reset-years" type="button" onClick={() => setYearFilter('all')}>{copy.years.all}</button>}
      </p>}

      {settingsSheet}
    </main>
  )
}

function SettingsSheet({
  onRead,
  onExport,
  onCloud,
  updates,
  canReload,
  copy,
  ui,
  settings,
  book,
  onUI,
  onChange,
  onClose,
  storage,
  request,
  setRequest,
}: {
  onCloud: () => void
  onExport: () => void
  updates: Updates
  canReload: boolean
  copy: import('./i18n').UICopy
  ui: UILanguage
  settings: ReadingSettings
  book?: BookMeta | null
  onRead: (language: string) => void
  onUI: (next: UILanguage) => void
  onChange: (patch: Partial<ReadingSettings>) => void
  onClose: () => void
  storage: { usage: number; quota: number } | null
  request: string
  setRequest: (value: string) => void
}) {
  const langs = book ? chineseReadingOptions(book.langs) : []
  return (
    <Sheet title={copy.settings} onClose={onClose} closeLabel={copy.close}>
      <section>
        <h3>{copy.layout}</h3>
        <div className="chips">
          {(['source', 'interlinear', 'paired'] as const).map((layout) => (
            <button
              key={layout}
              type="button"
              className={settings.layout === layout ? 'active' : ''}
              aria-pressed={settings.layout === layout}
              onClick={() => onChange({ layout })}
            >
              {layout === 'source'
                ? copy.layoutSource
                : layout === 'interlinear'
                  ? copy.layoutInterlinear
                  : copy.layoutPaired}
            </button>
          ))}
        </div>
      </section>

      {langs.length > 0 && (
        <section>
          <h3>{copy.show}</h3>
          <LanguageChoices available={langs} selected={book ? selectedReadingLanguages(settings.langs, book.langs) : []} ui={ui} onChange={next => onChange({ langs: next })} />
        </section>
      )}
      {book && <section><button type="button" onClick={onExport}><Download size={16} />{epubCopy[ui].title}</button></section>}
      {book && <section><TranslationRequest key={book.id} ui={ui} book={book} onRead={onRead} /></section>}
      <section><button type="button" className="cloud-entry" onClick={onCloud}><Sparkles size={18} />{cloudCopy[ui].title}</button></section>

      <Toggle label={copy.ruby} hint={copy.rubyHint} on={settings.ruby} onChange={(ruby) => onChange({ ruby })} />
      <Toggle label={copy.translationBubbles} hint={copy.translationBubblesHint} on={settings.translationBubbles} onChange={(translationBubbles) => onChange({ translationBubbles })} />
      <Toggle
        label={copy.grammar}
        hint={copy.grammarHint}
        on={settings.grammar}
        onChange={(grammar) => onChange({ grammar })}
      />
      <Toggle label={copy.serif} on={settings.serif} onChange={(serif) => onChange({ serif })} />

      <section>
        <label className="size-label" htmlFor="main-text-size">{copy.textSize}<output>{Math.round(settings.fontScale * 100)}%</output></label>
        <input
          id="main-text-size"
          type="range"
          min={0.85}
          max={2.5}
          step={0.05}
          value={settings.fontScale}
          onChange={(event) => onChange({ fontScale: Number(event.target.value) })}
        />
        <div className="chips size-presets">{[1,1.25,1.5,2,2.5].map(scale => <button key={scale} type="button" aria-pressed={Math.abs(settings.fontScale-scale)<.01} className={Math.abs(settings.fontScale-scale)<.01?'active':''} onClick={()=>onChange({fontScale:scale})}>{Math.round(scale*100)}%</button>)}</div>
        <label className="size-label" htmlFor="ruby-text-size">{copy.rubySize}<output>{Math.round(settings.rubyScale * 100)}%</output></label>
        <input id="ruby-text-size" type="range" min={0.7} max={1.8} step={0.05} value={settings.rubyScale} onChange={(event) => onChange({ rubyScale: Number(event.target.value) })} />
        <div className="type-preview" style={{ fontSize: `${settings.fontScale}rem`, '--ruby-size': `${settings.rubyScale * .52}rem` } as CSSProperties}>
          <Line line={ui === 'ja' ? [['文庫', 'ぶんこ'], 'で読む。'] : ui.startsWith('zh') ? [['阅读', 'yuè dú'], '，慢慢品味。'] : [['文庫', 'ぶんこ'], ' · A page to enjoy.']} ruby={settings.ruby} />
        </div>
      </section>

      <section><label htmlFor="interface-size" className="size-label">{readerComfortCopy[ui].interfaceSize}</label><select id="interface-size" value={settings.interfaceScale??1} onChange={event=>onChange({interfaceScale:Number(event.target.value)})}>{[1,1.15,1.3,1.5].map((scale,i)=><option value={scale} key={scale}>{[readerComfortCopy[ui].standard,readerComfortCopy[ui].large,readerComfortCopy[ui].larger,readerComfortCopy[ui].largest][i]} · {Math.round(scale*100)}%</option>)}</select><p className="hint">{readerComfortCopy[ui].interfaceHint}</p></section>

      <section>
        <h3>{copy.theme}</h3>
        <div className="chips">
          {(['paper', 'night', 'system'] as const).map((theme) => (
            <button
              key={theme}
              type="button"
              className={settings.theme === theme ? 'active' : ''}
              onClick={() => onChange({ theme })}
            >
              {theme === 'paper' ? copy.themePaper : theme === 'night' ? copy.themeNight : copy.themeSystem}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>{copy.interfaceLanguage}</h3>
        <div className="chips">
          {(Object.keys(uiLanguageNames) as UILanguage[]).map((code) => (
            <button key={code} type="button" className={ui === code ? 'active' : ''} onClick={() => onUI(code)}>
              {uiLanguageNames[code]}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>{copy.requestBook}</h3>
        <p className="hint">{copy.requestHint}</p>
        <div className="request">
          <input
            value={request}
            onChange={(event) => setRequest(event.target.value)}
            placeholder={copy.requestPlaceholder}
          />
          <a
            className="button"
            href={issueUrl(request || '')}
            target="_blank"
            rel="noreferrer noopener"
            aria-disabled={!request.trim()}
          >
            {copy.requestSend}
          </a>
        </div>
      </section>

      {!book && <section><TranslationRequest ui={ui} /></section>}

      {storage && (
        <section>
          <h3>{copy.storage}</h3>
          <p className="hint">
            {(storage.usage / 1e6).toFixed(1)} MB {copy.storageUsed}
          </p>
        </section>
      )}

      <SharedAccount ui={ui} onLogin={onCloud} />
      <UpdateSettings ui={ui} updates={updates} canReload={canReload} />
      <StoreLinks copy={copy} />
      <section>
        <h3>{copy.about}</h3>
        <p className="hint">{copy.aboutBody}</p>
        <p><a href={`${BUNKO_LEGAL_API}/privacy.html`} target="_blank" rel="noopener noreferrer">{agentCopy[ui].privacyLink}</a></p>
        <h3>{copy.rights}</h3>
        <p className="hint">{copy.rightsBody}</p>
        <h3>{copy.dictionarySources}</h3>
        <p className="hint"><a href="https://en-word.net/downloads" target="_blank" rel="noopener noreferrer">Open English WordNet 2025</a> (CC BY 4.0) · <a href="https://www.mdbg.net/chinese/dictionary?page=cc-cedict" target="_blank" rel="noopener noreferrer">CC-CEDICT / MDBG</a> (CC BY-SA 4.0) · <a href="https://www.edrdg.org/edrdg/licence.html" target="_blank" rel="noopener noreferrer">JMdict / EDRDG</a> (CC BY-SA 4.0)</p>
      </section>
    </Sheet>
  )
}

function Toggle({
  label,
  hint,
  on,
  onChange,
}: {
  label: string
  hint?: string
  on: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <section className="toggle">
      <label>
        <input type="checkbox" checked={on} onChange={(event) => onChange(event.target.checked)} />
        <span>{label}</span>
      </label>
      {hint && <p className="hint">{hint}</p>}
    </section>
  )
}
