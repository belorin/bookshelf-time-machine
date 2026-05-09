import type { BibliographicRecord, ShelfStyle } from '../types'
import { getSpineStyle } from '../utils/spineStyle'
import { getSpineTextLayout } from '../utils/spineText'

interface BookSpineProps {
  book: BibliographicRecord
  shelfStyle: ShelfStyle
  visualScale?: number
  isSelected: boolean
  onSelect: (book: BibliographicRecord) => void
}

export function BookSpine({ book, shelfStyle, visualScale = 1, isSelected, onSelect }: BookSpineProps) {
  const textLayout = getSpineTextLayout(book, shelfStyle, visualScale)
  const conditionClass = book.condition === '심한 마모' ? 'condition-heavy-wear' : `condition-${book.condition ?? '깨끗함'}`
  const spineClassName = [
    'book-spine',
    `format-${book.format ?? book.materialType}`,
    `binding-${book.binding ?? '미상'}`,
    conditionClass,
    `title-${textLayout.titleMode}`,
    textLayout.showBand ? 'has-band' : '',
    textLayout.showLibrarySticker ? 'has-library-sticker' : '',
    textLayout.showYear ? 'has-year' : '',
    textLayout.showPublisherMark ? 'has-publisher-mark' : '',
    textLayout.showOrnaments ? 'has-ornaments' : '',
    isSelected ? 'selected' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={spineClassName}
      style={{ ...getSpineStyle(book, shelfStyle, visualScale), ...textLayout.cssVariables }}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(book)
      }}
      title={`${book.title}, ${book.author}, ${book.publishedYear}년`}
      aria-label={`${book.title} 상세 보기`}
    >
      {textLayout.showOrnaments ? <span className="spine-top-rule" aria-hidden="true" /> : null}
      {textLayout.showBand ? <span className="spine-band" aria-hidden="true">{book.publishedYear}</span> : null}
      <span className="spine-title">{textLayout.displayTitle}</span>
      {textLayout.showPublisherMark ? (
        <span className="publisher-mark" aria-hidden="true">
          {book.publisher.slice(0, 1)}
        </span>
      ) : null}
      {textLayout.showLibrarySticker ? (
        <span className="library-sticker" aria-hidden="true">
          {book.spineLabel ?? String(book.publishedYear).slice(2)}
        </span>
      ) : null}
      {textLayout.showYear ? <span className="spine-year">{book.publishedYear}</span> : null}
      {textLayout.showOrnaments ? <span className="aging-marks" aria-hidden="true" /> : null}
    </button>
  )
}
