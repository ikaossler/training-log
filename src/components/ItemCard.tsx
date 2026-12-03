import { Link } from 'react-router'
import type { Item } from '../types'

type ItemCardProps = {
  item: Item
}

function ItemCard({ item }: ItemCardProps) {
  return (
    <li>
      <Link to={`/items/${item.id}`}>{item.title}</Link>
    </li>
  )
}

export default ItemCard