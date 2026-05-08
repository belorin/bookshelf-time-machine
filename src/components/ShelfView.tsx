import type { CSSProperties } from 'react'
import type { BibliographicRecord, ShelfStyle } from '../types'
import { getVisualSpineSize } from '../utils/spineStyle'
import { BookSpine } from './BookSpine'
import { EmptyState } from './EmptyState'

interface ShelfViewProps {
  books: BibliographicRecord[]
  shelfStyle: ShelfStyle
  selectedBook?: BibliographicRecord
  emptyMessage: string
  onSelectBook: (book: BibliographicRecord) => void
  onClearSelection: () => void
}

const shelfCount = 4
const targetRowWidth: Record<ShelfStyle, number> = {
  study: 420,
  bookstore: 370,
  archive: 395,
}

function arrangeShelves(books: BibliographicRecord[], shelfStyle: ShelfStyle) {
  const shelves: BibliographicRecord[][] = Array.from({ length: shelfCount }, () => [])
  let shelfIndex = 0
  let runningWidth = 0
  const densityGap = shelfStyle === 'study' ? 2 : shelfStyle === 'archive' ? 5 : 3

  books.forEach((book, index) => {
    const { width } = getVisualSpineSize(book)
    const target = targetRowWidth[shelfStyle] + ((shelfIndex % 2) * 46) - (shelfStyle === 'bookstore' ? 20 : 0)

    if (shelfIndex < shelfCount - 1 && shelves[shelfIndex].length > 2 && runningWidth + width > target) {
      shelfIndex += 1
      runningWidth = 0
    }

    shelves[shelfIndex].push(book)
    runningWidth += width + densityGap + (index % 4 === 0 && shelfStyle !== 'archive' ? 7 : 0)
  })

  return shelves
}

export function ShelfView({
  books,
  shelfStyle,
  selectedBook,
  emptyMessage,
  onSelectBook,
  onClearSelection,
}: ShelfViewProps) {
  const shelves = arrangeShelves(books, shelfStyle)

  return (
    <section className={`shelf-view shelf-${shelfStyle}`} aria-label="서가 시각화" onClick={onClearSelection}>
      {books.length === 0 ? (
        <EmptyState message={emptyMessage} />
      ) : (
        shelves.map((shelfBooks, index) => (
          <div
            className="wood-shelf"
            key={index}
            style={
              {
                '--row-inset': `${shelfStyle === 'archive' ? 8 : (index * 17 + shelfBooks.length * 5) % 38}px`,
                '--row-gap': `${shelfStyle === 'study' ? 2 : shelfStyle === 'archive' ? 5 : 3}px`,
              } as CSSProperties
            }
          >
            <div className="shelf-books">
              {shelfBooks.map((book) => (
                <BookSpine
                  key={book.id}
                  book={book}
                  shelfStyle={shelfStyle}
                  isSelected={selectedBook?.id === book.id}
                  onSelect={onSelectBook}
                />
              ))}
            </div>
          </div>
        ))
      )}
    </section>
  )
}
