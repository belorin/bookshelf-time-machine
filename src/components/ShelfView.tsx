import type { BibliographicRecord } from '../types'
import { BookSpine } from './BookSpine'
import { EmptyState } from './EmptyState'

interface ShelfViewProps {
  books: BibliographicRecord[]
  selectedBook?: BibliographicRecord
  emptyMessage: string
  onSelectBook: (book: BibliographicRecord) => void
  onClearSelection: () => void
}

const shelfCount = 4

export function ShelfView({
  books,
  selectedBook,
  emptyMessage,
  onSelectBook,
  onClearSelection,
}: ShelfViewProps) {
  const shelves = Array.from({ length: shelfCount }, (_, shelfIndex) =>
    books.filter((_, bookIndex) => bookIndex % shelfCount === shelfIndex),
  )

  return (
    <section className="shelf-view" aria-label="서가 시각화" onClick={onClearSelection}>
      {books.length === 0 ? (
        <EmptyState message={emptyMessage} />
      ) : (
        shelves.map((shelfBooks, index) => (
          <div className="wood-shelf" key={index}>
            <div className="shelf-books">
              {shelfBooks.map((book) => (
                <BookSpine
                  key={book.id}
                  book={book}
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
