import { Link } from 'react-router'
import type { Item } from '../types'
import CategoryIcon from './CategoryIcon'
import RatingBars from './RatingBars'

type ItemCardProps = {
  item: Item
}

function ItemCard({ item }: ItemCardProps) {
  const statusClass = item.status.toLowerCase().split(' ').join('-')
  const meta = [item.subtitle, item.category].filter(Boolean).join(' · ')

  return (
    <li>
      <Link to={`/items/${item.id}`} className={`item-card is-${statusClass}`}>
        <div className="item-icon">
          <CategoryIcon category={item.category} />
        </div>

        <div className="item-info">
          <span className="item-title">{item.title}</span>
          <span className="item-meta">{meta}</span>
        </div>

        <div className={`item-side status-${statusClass}`}>
          <span>{item.status}</span>
                    {item.rating && item.status !== 'Want to try' ? (
            <RatingBars rating={item.rating} />
          ) : (
            <span className="not-rated">Not rated yet</span>
          )}
        </div>
      </Link>
    </li>
  )
}

export default ItemCard