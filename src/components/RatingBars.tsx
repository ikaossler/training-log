type RatingBarsProps = {
  rating: number
}

function RatingBars({ rating }: RatingBarsProps) {
  return (
    <div className="rating-bars" role="img" aria-label={`Rating ${rating} of 5`}>
      {[1, 2, 3, 4, 5].map((step) => (
        <span key={step} className={step <= rating ? 'filled' : ''}></span>
      ))}
    </div>
  )
}

export default RatingBars