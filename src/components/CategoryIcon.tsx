type CategoryIconProps = {
  category: string
  size?: number
}

function CategoryIcon({ category, size = 26 }: CategoryIconProps) {
  if (category === 'Flexibility') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="5" r="2" />
        <path d="M4 11c3 1 5 1 8 1s5 0 8-1M12 12v4M8 21l4-5 4 5" />
      </svg>
    )
  }

  if (category === 'Cardio') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12h4l2-5 4 10 2-5h6" />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" />
    </svg>
  )
}

export default CategoryIcon