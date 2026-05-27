const styles = {
  active:    'bg-green-100 text-green-700 border border-green-200',
  scheduled: 'bg-blue-100 text-blue-600 border border-blue-200',
  closed:    'bg-red-100 text-red-500 border border-red-200',
  template:  'bg-purple-100 text-purple-600 border border-purple-200',
}

const icons = {
  active:    '✈',
  scheduled: '🕐',
  closed:    null,
  template:  null,
}

export function Badge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
      {icons[status] && <span aria-hidden="true">{icons[status]}</span>}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}
