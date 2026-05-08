import type { BibliographicRecord } from '../types'
import { getSpineStyle } from '../utils/spineStyle'

interface BookSpineProps {
  book: BibliographicRecord
  isSelected: boolean
  onSelect: (book: BibliographicRecord) => void
}

export function BookSpine({ book, isSelected, onSelect }: BookSpineProps) {
  return (
    <button
      type="button"
      className={`book-spine ${isSelected ? 'selected' : ''}`}
      style={getSpineStyle(book)}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(book)
      }}
      title={`${book.title}, ${book.author}, ${book.publishedYear}년`}
      aria-label={`${book.title} 상세 보기`}
    >
      <span className="spine-year">{book.publishedYear}</span>
      <span className="spine-title">{book.title}</span>
    </button>
  )
}
