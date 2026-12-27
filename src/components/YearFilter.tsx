import { CalendarDays, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Sheet } from './Sheet'
import { useBackAction } from '../lib/backNavigation'
import { bookDate, periodFor, periods, yearCounts, yearLabel, type YearFilter } from '../lib/bookYear'
import type { BookRow } from '../types'
import type { UICopy } from '../i18n'

export function BookYear({ book, copy, showUndated = false }: { book: BookRow; copy: UICopy; showUndated?: boolean }) {
  const date = bookDate(book)
  if (!date && !showUndated) return null
  const value = yearLabel(date?.year ?? 'undated', copy)
  const text = date?.kind === 'approximate' ? copy.years.circa.replace('{n}', value)
    : date?.kind === 'editions' ? copy.years.edition.replace('{n}', value) : value
  return <><span className="book-year">{text}</span> · </>
}

export function LibraryYears({ books, copy, value, onChange }: {
  books: BookRow[]
  copy: UICopy
  value: YearFilter
  onChange: (value: YearFilter) => void
}) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  useBackAction(close, open, 40)
  const label = yearLabel(value, copy)
  const choose = (next: YearFilter) => { onChange(next); close() }
  const counts = open ? yearCounts(books) : new Map<YearFilter, number>()
  const years = [...counts.keys()].filter((key): key is number => typeof key === 'number').sort((a, b) => a - b)
  return <>
    <button type="button" className="year-trigger" aria-haspopup="dialog" aria-expanded={open}
      data-active={value !== 'all'} title={label} aria-label={copy.years.title + ' · ' + label} onClick={() => setOpen(true)}>
      <CalendarDays size={16} aria-hidden="true" /><span>{label}</span><ChevronDown size={14} aria-hidden="true" />
    </button>
    {open && <Sheet title={copy.years.title} closeLabel={copy.close} onClose={close}>
      <div className="year-picker">
        <div className="year-periods">
          {(['all', ...periods] as const).filter(key => counts.has(key) || key === value).map(key => (
            <button key={key} type="button" aria-pressed={value === key} onClick={() => choose(key)}>
              <span>{yearLabel(key, copy)}</span> <span>{counts.get(key) ?? 0}</span>
            </button>
          ))}
        </div>
        {years.length > 0 && <select aria-label={copy.years.exact} value={typeof value === 'number' && counts.has(value) ? value : ''}
          onChange={event => choose(Number(event.target.value))}>
          <option value="" disabled>{copy.years.exact}</option>
          {periods.map(period => {
            const options = years.filter(year => periodFor(year) === period)
            return options.length > 0 && <optgroup key={period} label={yearLabel(period, copy)}>
              {options.map(year => <option key={year} value={year}>{yearLabel(year, copy)} · {counts.get(year)}</option>)}
            </optgroup>
          })}
        </select>}
        <p>{copy.years.hint}</p>
      </div>
    </Sheet>}
  </>
}
