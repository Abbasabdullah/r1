export default function StatsBar({ customers }) {
  const total = customers.length
  const active = customers.filter(c => c.status === 'active').length
  const trial = customers.filter(c => c.status === 'trial').length
  const cancelled = customers.filter(c => c.status === 'cancelled').length
  const mrr = customers
    .filter(c => c.status === 'active' || c.status === 'trial')
    .reduce((sum, c) => {
      const amt = Number(c.amount) || 0
      if (c.billingCycle === 'yearly') return sum + amt / 12
      if (c.billingCycle === 'quarterly') return sum + amt / 3
      return sum + amt
    }, 0)

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <Stat label="Total Customers" value={total} color="brand" />
      <Stat label="Active" value={active} color="green" />
      <Stat label="Trial" value={trial} color="purple" />
      <Stat label="MRR (est.)" value={`$${mrr.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} color="brand" />
    </div>
  )
}

const COLOR_MAP = {
  brand:  { bg: 'bg-brand-700', text: 'text-white', sub: 'text-brand-200' },
  green:  { bg: 'bg-green-600', text: 'text-white', sub: 'text-green-100' },
  purple: { bg: 'bg-purple-600', text: 'text-white', sub: 'text-purple-100' },
}

function Stat({ label, value, color }) {
  const c = COLOR_MAP[color] ?? COLOR_MAP.brand
  return (
    <div className={`${c.bg} rounded-xl px-5 py-4 shadow`}>
      <p className={`text-3xl font-bold ${c.text}`}>{value}</p>
      <p className={`text-sm mt-1 ${c.sub}`}>{label}</p>
    </div>
  )
}
