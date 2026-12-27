// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { useState } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { copies } from '../i18n'
import { goBack } from '../lib/backNavigation'
import { LibraryYears, BookYear } from './YearFilter'
import type { YearFilter } from '../lib/bookYear'
import type { BookRow } from '../types'

const copy = copies.en
const books = ['iliad-homer', 'pride-and-prejudice', 'unknown-id'].map(id => ({ id } as BookRow))
afterEach(cleanup)

it('lets readers select a period or a single year, then clear even an empty shelf', () => {
  function Picker({ rows }: { rows: BookRow[] }) {
    const [value, change] = useState<YearFilter>('all')
    return <LibraryYears books={rows} copy={copy} value={value} onChange={change} />
  }
  const view = render(<Picker rows={books} />)
  const button = screen.getByRole('button', { name: /Filter by year/ })
  fireEvent.click(button)
  fireEvent.click(screen.getByRole('button', { name: '1800–1849 1' }))
  expect(button).toHaveTextContent('1800–1849')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  fireEvent.click(button)
  fireEvent.change(screen.getByRole('combobox'), { target: { value: '-750' } })
  expect(button).toHaveTextContent('750 BCE')
  view.rerender(<Picker rows={[]} />)
  fireEvent.click(button)
  fireEvent.click(screen.getByRole('button', { name: 'All years 0' }))
  expect(button).toHaveTextContent('All years')
})

it('closes on Back without applying a change and distinguishes approximate and absent dates', () => {
  const change = vi.fn()
  render(<>
    <LibraryYears books={books} copy={copy} value="all" onChange={change} />
    <BookYear book={books[0]} copy={copy} />
    <BookYear book={books[2]} copy={copy} showUndated />
  </>)
  expect(screen.getByText('c. 750 BCE')).toBeInTheDocument()
  expect(screen.getByText('Undated')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /Filter by year/ }))
  act(() => { expect(goBack()).toBe(true) })
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(change).not.toHaveBeenCalled()
})
