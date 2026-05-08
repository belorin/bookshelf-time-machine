interface EmptyStateProps {
  message: string
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="empty-state" role="status">
      <strong>비어 있는 칸</strong>
      <p>{message}</p>
    </div>
  )
}
