import { useMemo, useState } from 'react'
import './App.css'
import { ArchiveNote } from './components/ArchiveNote'
import { BookDetailPanel } from './components/BookDetailPanel'
import { ModeToggle } from './components/ModeToggle'
import { ShelfStyleToggle } from './components/ShelfStyleToggle'
import { ShelfView } from './components/ShelfView'
import { YearNavigator } from './components/YearNavigator'
import { sampleBooks } from './data/sampleBooks'
import type { BibliographicRecord, ShelfMode, ShelfStyle } from './types'
import { getBooksForMode } from './utils/bookFilters'

const minYear = 1900
const maxYear = 1980

function getEmptyMessage(mode: ShelfMode, year: number) {
  if (mode === 'magazine') {
    return `${year}년에 해당하는 잡지 샘플 기록이 아직 없습니다.`
  }

  if (mode === 'year') {
    return `${year}년에 출판된 샘플 기록이 아직 없습니다.`
  }

  return `${year}년까지의 서가를 구성할 샘플 기록이 아직 없습니다.`
}

function App() {
  const [selectedYear, setSelectedYear] = useState(1935)
  const [mode, setMode] = useState<ShelfMode>('cumulative')
  const [shelfStyle, setShelfStyle] = useState<ShelfStyle>('study')
  const [selectedBook, setSelectedBook] = useState<BibliographicRecord>()

  const visibleBooks = useMemo(
    () => getBooksForMode(sampleBooks, selectedYear, mode),
    [selectedYear, mode],
  )

  const handleYearChange = (year: number) => {
    setSelectedYear(year)
    setSelectedBook(undefined)
  }

  const handleModeChange = (nextMode: ShelfMode) => {
    setMode(nextMode)
    setSelectedBook(undefined)
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">시간을 넘기는 사적 서가</p>
          <h1>연도의 서가</h1>
          <p className="intro">
            선택한 해의 출판물과 그때까지 축적된 책장을 조용한 서가 풍경으로 살펴봅니다.
          </p>
        </div>
        <div className="year-plaque" aria-label="현재 선택한 연도">
          {selectedYear}
        </div>
      </header>

      <section className="control-band">
        <YearNavigator
          selectedYear={selectedYear}
          minYear={minYear}
          maxYear={maxYear}
          onYearChange={handleYearChange}
        />
        <div className="toggle-stack">
          <ModeToggle mode={mode} onModeChange={handleModeChange} />
          <ShelfStyleToggle shelfStyle={shelfStyle} onShelfStyleChange={setShelfStyle} />
        </div>
      </section>

      <section className="workspace">
        <div className="shelf-column">
          <div className="shelf-heading">
            <div>
              <p className="eyebrow">서가 해석</p>
              <h2>
                {mode === 'year'
                  ? '그해 새로 놓인 책'
                  : mode === 'magazine'
                    ? '그해의 잡지 가판대'
                    : '그해까지 남아 있던 책장'}
              </h2>
            </div>
            <p>{visibleBooks.length}건 표시</p>
          </div>
          <ShelfView
            books={visibleBooks}
            shelfStyle={shelfStyle}
            selectedBook={selectedBook}
            emptyMessage={getEmptyMessage(mode, selectedYear)}
            onSelectBook={setSelectedBook}
            onClearSelection={() => setSelectedBook(undefined)}
          />
        </div>
        <BookDetailPanel book={selectedBook} />
      </section>

      <ArchiveNote />
    </main>
  )
}

export default App
