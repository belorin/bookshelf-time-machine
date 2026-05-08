interface YearNavigatorProps {
  selectedYear: number
  minYear: number
  maxYear: number
  onYearChange: (year: number) => void
}

export function YearNavigator({
  selectedYear,
  minYear,
  maxYear,
  onYearChange,
}: YearNavigatorProps) {
  return (
    <section className="year-navigator" aria-label="연도 선택">
      <button
        type="button"
        className="year-step"
        onClick={() => onYearChange(Math.max(minYear, selectedYear - 1))}
        disabled={selectedYear === minYear}
        aria-label="이전 연도"
      >
        이전
      </button>
      <div className="year-readout">
        <span>선택한 연도</span>
        <strong>{selectedYear}</strong>
      </div>
      <button
        type="button"
        className="year-step"
        onClick={() => onYearChange(Math.min(maxYear, selectedYear + 1))}
        disabled={selectedYear === maxYear}
        aria-label="다음 연도"
      >
        다음
      </button>
      <input
        className="year-slider"
        type="range"
        min={minYear}
        max={maxYear}
        value={selectedYear}
        onChange={(event) => onYearChange(Number(event.target.value))}
        aria-label="연도 슬라이더"
      />
      <div className="year-bounds" aria-hidden="true">
        <span>{minYear}</span>
        <span>{maxYear}</span>
      </div>
    </section>
  )
}
