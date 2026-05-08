import type { ShelfStyle } from '../types'

const styles: Array<{ value: ShelfStyle; label: string }> = [
  { value: 'study', label: '서재' },
  { value: 'bookstore', label: '헌책방' },
  { value: 'archive', label: '서고' },
]

interface ShelfStyleToggleProps {
  shelfStyle: ShelfStyle
  onShelfStyleChange: (style: ShelfStyle) => void
}

export function ShelfStyleToggle({ shelfStyle, onShelfStyleChange }: ShelfStyleToggleProps) {
  return (
    <div className="shelf-style-toggle" role="group" aria-label="책장 보기">
      <span>책장 보기:</span>
      {styles.map((item) => (
        <button
          key={item.value}
          type="button"
          className={item.value === shelfStyle ? 'active' : ''}
          onClick={() => onShelfStyleChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
