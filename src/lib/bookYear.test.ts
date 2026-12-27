import { describe, expect, it } from 'vitest'
import { bookDate, matchesYear, periodFor, yearCounts, yearLabel } from './bookYear'
import { orderBooks } from './libraryOrder'
import { copies } from '../i18n'
import years from '../data/bookYears.json'
import type { BookRow } from '../types'

function row(id: string, publicationYear?: number): BookRow {
  return { id, publicationYear, addedAt: '2026-09-01T17:31:00Z', primary: 'en', title: { en: id }, author: 'A',
    mode: 'plain', langs: ['en'], chapters: 1, paras: 1, bytes: 1, sha256: '' }
}

describe('library chronology', () => {
  it('orders across BCE and CE, keeping undated books last and ties in title order both ways', () => {
    const books = [row('X'), row('T 10', 20), row('D', -2), row('Y', 0), row('T 2', 20), row('A', -500)]
    const original = [...books]
    expect(orderBooks(books, 'oldest', {}, 'en').map(b => b.id)).toEqual(['A', 'D', 'T 2', 'T 10', 'X', 'Y'])
    expect(orderBooks(books, 'newest', {}, 'en').map(b => b.id)).toEqual(['T 2', 'T 10', 'D', 'A', 'X', 'Y'])
    expect(books).toEqual(original)
  })

  it('prefers explicit catalog dates, with local metadata for old and offline catalogs', () => {
    expect(bookDate(row('zizhi-tongjian'))).toEqual({ year: 1084, kind: 'works' })
    expect(bookDate({ ...row('zizhi-tongjian', 1085), approximateYear: true })).toEqual({ year: 1085, kind: 'approximate' })
    expect(bookDate(row('genji-modern'))?.kind).toBe('approximate')
    expect(bookDate(row('travel-xian'))?.kind).toBe('editions')
    for (const bad of [0, NaN, 1800.5, Infinity, 12000, -12000, '2026' as unknown as number]) {
      expect(bookDate(row('constructor', bad))).toBeUndefined()
    }
    expect(bookDate(row('no-date'))).toBeUndefined()
    expect(bookDate(row('pride-and-prejudice', NaN))?.year).toBe(1813)
  })

  it('uses distinct validated catalog ids and years', () => {
    const entries = Object.values(years).flatMap(group => Object.entries(group))
    expect(new Set(entries.map(([id]) => id)).size).toBe(entries.length)
    for (const [id, year] of entries) {
      expect(id).toMatch(/^[a-z0-9-]+$/)
      expect(Number.isInteger(year) && year !== 0 && Math.abs(year) <= 9999).toBe(true)
    }
  })

  it('counts only the current shelf and keeps exact years distinct from ranges and unknowns', () => {
    const books = [row('A', -1), row('B', 1), row('C', 1850), row('D', 1850), row('E')]
    const counts = yearCounts(books)
    expect([...counts.entries()]).toEqual([['all', 5], ['bce', 1], [-1, 1], ['1–999', 1], [1, 1], ['1850–1899', 2], [1850, 2], ['undated', 1]])
    for (const [key, count] of counts) expect(books.filter(b => matchesYear(b, key))).toHaveLength(count)
    expect([999, 1000, 1499, 1500, 1799, 1800, 1849, 1850, 1899, 1900, 1949, 1950, 1999, 2000].map(periodFor))
      .toEqual(['1–999','1000–1499','1000–1499','1500–1799','1500–1799','1800–1849','1800–1849','1850–1899','1850–1899','1900–1949','1900–1949','1950–1999','1950–1999','2000+'])
    expect(Object.values(copies).map(copy => yearLabel(-91, copy))).toEqual(['91 BCE', '公元前91年', '西元前91年', '紀元前91年'])
  })
})
