import years from '../data/bookYears.json'
import type { BookRow } from '../types'
import type { UICopy } from '../i18n'

type YearKind = keyof typeof years
export type BookDate = { year: number; kind: YearKind }
const dates = new Map<string, BookDate>()
for (const kind of ['works', 'approximate', 'editions'] as const) {
  for (const [id, year] of Object.entries(years[kind])) dates.set(id, { year, kind })
}

// New catalog entries can supply a date without a client update. A catalog
// addition, translation or download timestamp says nothing about the work's age.
export function bookDate(book: Pick<BookRow, 'id' | 'publicationYear' | 'approximateYear'>) {
  const year = book.publicationYear
  if (typeof year === 'number' && Number.isInteger(year) && year !== 0 && year >= -9999 && year <= 9999) {
    return { year, kind: book.approximateYear === true ? 'approximate' : 'works' } as BookDate
  }
  return dates.get(book.id)
}

export function compareYears(a: BookRow, b: BookRow, newest: boolean): number {
  const left = bookDate(a)?.year
  const right = bookDate(b)?.year
  if (left === undefined || right === undefined) return Number(left === undefined) - Number(right === undefined)
  return newest ? right - left : left - right
}

export const periods = ['bce', '1–999', '1000–1499', '1500–1799', '1800–1849', '1850–1899', '1900–1949', '1950–1999', '2000+', 'undated'] as const
export type Period = typeof periods[number]
export type YearFilter = 'all' | Period | number

export function periodFor(year?: number): Period {
  if (year === undefined) return 'undated'
  if (year < 0) return 'bce'
  if (year < 1000) return '1–999'
  if (year < 1500) return '1000–1499'
  if (year < 1800) return '1500–1799'
  if (year < 1850) return '1800–1849'
  if (year < 1900) return '1850–1899'
  if (year < 1950) return '1900–1949'
  if (year < 2000) return '1950–1999'
  return '2000+'
}

export function matchesYear(book: BookRow, filter: YearFilter) {
  if (filter === 'all') return true
  const year = bookDate(book)?.year
  return typeof filter === 'number' ? filter === year : filter === periodFor(year)
}

export function yearCounts(books: BookRow[]) {
  const counts = new Map<YearFilter, number>([['all', books.length]])
  for (const book of books) {
    const year = bookDate(book)?.year
    const range = periodFor(year)
    counts.set(range, (counts.get(range) ?? 0) + 1)
    if (year !== undefined) counts.set(year, (counts.get(year) ?? 0) + 1)
  }
  return counts
}

export function yearLabel(filter: YearFilter, copy: UICopy): string {
  if (typeof filter === 'number') return filter < 0 ? copy.years.before.replace('{n}', String(-filter)) : String(filter)
  return filter === 'all' || filter === 'undated' || filter === 'bce' ? copy.years[filter] : filter
}
