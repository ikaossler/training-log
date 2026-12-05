import type { Item } from '../types'

type StatusStatsProps = {
  items: Item[]
}

const STATUSES = ['Active', 'Want to try', 'Paused', 'Quit']

function StatusStats({ items }: StatusStatsProps) {
  return (
    <div className="stats">
      {STATUSES.map((status) => {
        const count = items.filter((item) => item.status === status).length
        const className = 'status-' + status.toLowerCase().split(' ').join('-')

        return (
          <div key={status} className="stat">
            <span className={`stat-number ${className}`}>{count}</span>
            <span className="stat-label">{status}</span>
          </div>
        )
      })}
    </div>
  )
}

export default StatusStats