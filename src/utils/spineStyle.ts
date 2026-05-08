import type { CSSProperties } from 'react'
import type { BibliographicRecord, ShelfStyle } from '../types'

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function hashRecord(book: BibliographicRecord) {
  return Array.from(book.id).reduce((total, char) => total + char.charCodeAt(0), 0)
}

export function getVisualSpineSize(book: BibliographicRecord) {
  const physicalHeight = book.heightCm ? book.heightCm * 7.15 : book.spineHeight
  const baseThickness = book.thicknessCm ? book.thicknessCm * 12.5 : book.spineWidth
  const formatBoost = book.format === '잡지' ? 14 : book.format === '대형본' ? 5 : book.format === '팸플릿' ? -4 : 0
  const height = clamp(physicalHeight, 104, book.format === '대형본' ? 216 : 202)
  const width = clamp(baseThickness + formatBoost, book.format === '팸플릿' ? 12 : 18, book.format === '잡지' ? 58 : 52)

  return { height, width }
}

export function getSpineStyle(book: BibliographicRecord, shelfStyle: ShelfStyle): CSSProperties {
  const { height, width } = getVisualSpineSize(book)
  const ageTint = Math.min(0.32, Math.max(0, (1980 - book.publishedYear) / 260))
  const hash = hashRecord(book)
  const bookstoreTilt = shelfStyle === 'bookstore' ? ((hash % 9) - 4) * 0.72 : 0
  const studyTilt = shelfStyle === 'study' ? ((hash % 5) - 2) * 0.22 : 0
  const archiveTilt = shelfStyle === 'archive' ? ((hash % 3) - 1) * 0.08 : 0
  const conditionWear = book.condition === '심한 마모' ? 0.34 : book.condition === '낡음' ? 0.26 : book.condition === '빛바램' ? 0.18 : 0.08
  const paperTexture = book.binding === '양장' ? 0.2 : book.format === '잡지' || book.format === '팸플릿' ? 0.5 : 0.34
  const labelTone = shelfStyle === 'archive' ? '#efe8d3' : '#f2ddaa'

  return {
    '--spine-color': book.spineColor,
    '--spine-height': `${height}px`,
    '--spine-width': `${width}px`,
    '--age-tint': ageTint,
    '--edge-wear': conditionWear,
    '--paper-texture': paperTexture,
    '--spine-tilt': `${bookstoreTilt + studyTilt + archiveTilt}deg`,
    '--baseline-offset': `${shelfStyle === 'bookstore' ? hash % 5 : shelfStyle === 'archive' ? 0 : hash % 2}px`,
    '--label-tone': labelTone,
    '--mark-offset': `${10 + (hash % 18)}px`,
  } as CSSProperties
}
