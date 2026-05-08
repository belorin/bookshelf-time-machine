import type { BibliographicRecord, ShelfStyle } from '../types'
import { getSpineStyle } from '../utils/spineStyle'

interface BookSpineProps {
  book: BibliographicRecord
  shelfStyle: ShelfStyle
  isSelected: boolean
  onSelect: (book: BibliographicRecord) => void
}

export function BookSpine({ book, shelfStyle, isSelected, onSelect }: BookSpineProps) {
  const titleDirection = book.spineTitleDirection ?? '세로'
  const titleText = titleDirection === '무제' ? book.spineLabel : book.title
  const conditionClass = book.condition === '심한 마모' ? 'condition-heavy-wear' : `condition-${book.condition ?? '깨끗함'}`
  const spineClassName = [
    'book-spine',
    `format-${book.format ?? book.materialType}`,
    `binding-${book.binding ?? '미상'}`,
    conditionClass,
    `title-${titleDirection}`,
    book.hasBand ? 'has-band' : '',
    book.hasLibrarySticker ? 'has-library-sticker' : '',
    isSelected ? 'selected' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={spineClassName}
      style={getSpineStyle(book, shelfStyle)}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(book)
      }}
      title={`${book.title}, ${book.author}, ${book.publishedYear}년`}
      aria-label={`${book.title} 상세 보기`}
    >
      <span className="spine-top-rule" aria-hidden="true" />
      {book.hasBand ? <span className="spine-band" aria-hidden="true">{book.publishedYear}</span> : null}
      <span className="spine-title">{titleText}</span>
      <span className="publisher-mark" aria-hidden="true">
        {book.publisher.slice(0, 1)}
      </span>
      {book.hasLibrarySticker || shelfStyle === 'archive' ? (
        <span className="library-sticker" aria-hidden="true">
          {book.spineLabel ?? String(book.publishedYear).slice(2)}
        </span>
      ) : null}
      <span className="spine-year">{book.hasBand ? '' : book.publishedYear}</span>
      <span className="aging-marks" aria-hidden="true" />
    </button>
  )
}
