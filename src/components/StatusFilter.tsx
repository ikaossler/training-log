type StatusFilterProps = {
  status: string
  onChange: (status: string) => void
}

function StatusFilter({ status, onChange }: StatusFilterProps) {
  return (
    <div className="filters">
      <button className={status === '' ? 'active' : ''} onClick={() => onChange('')}>All</button>
      <button className={status === 'Want to try' ? 'active' : ''} onClick={() => onChange('Want to try')}>Want to try</button>
      <button className={status === 'Active' ? 'active' : ''} onClick={() => onChange('Active')}>Active</button>
      <button className={status === 'Paused' ? 'active' : ''} onClick={() => onChange('Paused')}>Paused</button>
      <button className={status === 'Quit' ? 'active' : ''} onClick={() => onChange('Quit')}>Quit</button>
    </div>
  )
}

export default StatusFilter