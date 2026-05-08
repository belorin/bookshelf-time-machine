import type { BibliographicRecord } from '../types'

interface BookDetailPanelProps {
  book?: BibliographicRecord
}

export function BookDetailPanel({ book }: BookDetailPanelProps) {
  if (!book) {
    return (
      <aside className="detail-panel empty-detail" aria-label="선택한 자료 상세">
        <h2>자료 상세</h2>
        <p>책등을 누르면 서지 형식의 샘플 기록을 볼 수 있습니다.</p>
      </aside>
    )
  }

  const rows = [
    ['제목', book.title],
    ['저자', book.author],
    ['출판사', book.publisher],
    ['출판연도', `${book.publishedYear}년`],
    ['출판월', book.publishedMonth ? `${book.publishedMonth}월` : undefined],
    ['자료 유형', book.materialType],
    ['언어', book.language],
    ['출처', book.sourceName],
    ['검증 등급', book.verifiedLevel],
    ['출판지', book.publicationPlace],
    ['분류', book.classification],
    ['판형', book.format],
    ['장정', book.binding],
    ['쪽수', book.pageCount ? `${book.pageCount}쪽` : undefined],
    [
      '크기',
      book.heightCm && book.thicknessCm
        ? `${book.heightCm} × ${book.thicknessCm} cm`
        : book.heightCm
          ? `${book.heightCm} cm`
          : undefined,
    ],
    ['상태', book.condition],
    ['책등 표기', book.spineTitleDirection],
  ].filter((row): row is [string, string] => Boolean(row[1]))

  return (
    <aside className="detail-panel" aria-label="선택한 자료 상세">
      <p className="detail-kicker">선택한 책</p>
      <h2>{book.title}</h2>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="description-block">
        <h3>짧은 설명</h3>
        <p>{book.description}</p>
      </div>
    </aside>
  )
}
