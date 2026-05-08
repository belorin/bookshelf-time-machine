import type { CSSProperties } from 'react'
import type { BibliographicRecord } from '../types'

export function getSpineStyle(book: BibliographicRecord): CSSProperties {
  const ageTint = Math.min(0.32, Math.max(0, (1980 - book.publishedYear) / 260))

  return {
    '--spine-color': book.spineColor,
    '--spine-height': `${book.spineHeight}px`,
    '--spine-width': `${book.spineWidth}px`,
    '--age-tint': ageTint,
  } as CSSProperties
}
