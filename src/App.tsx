import { useEffect, useMemo, useState } from 'react'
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
const modeLabels: Record<ShelfMode, string> = {
  year: '그해 나온 책',
  cumulative: '그해까지의 서가',
  magazine: '잡지 가판대',
}
const shelfStyleLabels: Record<ShelfStyle, string> = {
  study: '서재',
  bookstore: '헌책방',
  archive: '서고',
}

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
  const [isShelfFullscreen, setIsShelfFullscreen] = useState(false)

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

  useEffect(() => {
    if (!isShelfFullscreen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsShelfFullscreen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isShelfFullscreen])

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
            <div className="shelf-heading-actions">
              <p>{visibleBooks.length}건 표시</p>
              <button type="button" className="fullscreen-open-button" onClick={() => setIsShelfFullscreen(true)}>
                책장 크게 보기
              </button>
            </div>
          </div>
          <ShelfView
            books={visibleBooks}
            shelfStyle={shelfStyle}
            selectedBook={selectedBook}
            emptyMessage={getEmptyMessage(mode, selectedYear)}
            visualScale={1.32}
            onSelectBook={setSelectedBook}
            onClearSelection={() => setSelectedBook(undefined)}
          />
        </div>
        <BookDetailPanel book={selectedBook} />
      </section>

      <ArchiveNote />

      {isShelfFullscreen ? (
        <div className="shelf-fullscreen" role="dialog" aria-modal="true" aria-label="책장 크게 보기">
          <div className="fullscreen-topbar">
            <div className="fullscreen-meta" aria-label="현재 책장 정보">
              <span>{selectedYear}년</span>
              <span>{modeLabels[mode]}</span>
              <span>{shelfStyleLabels[shelfStyle]}</span>
            </div>
            <button type="button" className="fullscreen-close-button" onClick={() => setIsShelfFullscreen(false)}>
              닫기
            </button>
          </div>
          <div className="fullscreen-body">
            <div className="fullscreen-shelf-stage">
              <ShelfView
                books={visibleBooks}
                shelfStyle={shelfStyle}
                selectedBook={selectedBook}
                emptyMessage={getEmptyMessage(mode, selectedYear)}
                visualScale={2}
                onSelectBook={setSelectedBook}
                onClearSelection={() => setSelectedBook(undefined)}
              />
            </div>
            <div className="fullscreen-detail">
              <BookDetailPanel book={selectedBook} />
            </div>
          </div>
        </div>
      ) : null}
    </main>
  )
}

export default App
