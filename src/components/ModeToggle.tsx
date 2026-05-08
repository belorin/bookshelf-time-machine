import type { ShelfMode } from '../types'

const modes: Array<{ value: ShelfMode; label: string }> = [
  { value: 'year', label: '그해 나온 책' },
  { value: 'cumulative', label: '그해까지의 서가' },
  { value: 'magazine', label: '잡지 가판대' },
]

interface ModeToggleProps {
  mode: ShelfMode
  onModeChange: (mode: ShelfMode) => void
}

export function ModeToggle({ mode, onModeChange }: ModeToggleProps) {
  return (
    <div className="mode-toggle" role="group" aria-label="서가 표시 방식">
      {modes.map((item) => (
        <button
          key={item.value}
          type="button"
          className={item.value === mode ? 'active' : ''}
          onClick={() => onModeChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
