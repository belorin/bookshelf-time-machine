import type { BibliographicRecord, ShelfMode, VerifiedLevel } from '../types'

const verifiedWeight: Record<VerifiedLevel, number> = {
  '형식 점검 샘플': 3,
  '서지 구조 샘플': 2,
  '미검증 샘플': 1,
}

export function getBooksForMode(
  books: BibliographicRecord[],
  selectedYear: number,
  mode: ShelfMode,
) {
  if (mode === 'year') {
    return books.filter((book) => book.publishedYear === selectedYear)
  }

  if (mode === 'magazine') {
    return books.filter(
      (book) => book.materialType === '잡지' && book.publishedYear === selectedYear,
    )
  }

  return books
    .filter((book) => book.publishedYear <= selectedYear)
    .sort((a, b) => {
      const verifiedDelta = verifiedWeight[b.verifiedLevel] - verifiedWeight[a.verifiedLevel]
      if (verifiedDelta !== 0) return verifiedDelta
      const ageDelta = a.publishedYear - b.publishedYear
      if (ageDelta !== 0) return ageDelta
      return b.spineHeight - a.spineHeight
    })
    .slice(0, 54)
    .sort((a, b) => a.publishedYear - b.publishedYear)
}
