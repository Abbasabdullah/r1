const STATUS_STYLES = {
  active:    'bg-green-100 text-green-700',
  paused:    'bg-yellow-100 text-yellow-700',
  cancelled: 'bg-red-100 text-red-700',
  trial:     'bg-purple-100 text-purple-700',
}

export default function CustomerTable({ customers, onEdit, onDelete }) {
  if (customers.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-4xl mb-3">👤</p>
        <p className="text-sm">No customers yet. Add your first one above.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <Th>Customer</Th>
            <Th>Plan</Th>
            <Th>Billing</Th>
            <Th>Amount</Th>
            <Th>Period</Th>
            <Th>Start Date</Th>
            <Th>Status</Th>
            <Th>Auto-Renew</Th>
            <Th>Notes</Th>
            <Th align="right">Actions</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {customers.map(c => (
            <tr key={c.id} className="hover:bg-brand-50 transition-colors">
              <td className="px-4 py-3">
                <div className="font-semibold text-gray-900">{c.name}</div>
                <div className="text-gray-400 text-xs">{c.email}</div>
                {c.phone && <div className="text-gray-400 text-xs">{c.phone}</div>}
              </td>
              <td className="px-4 py-3 font-medium text-gray-800">{c.plan}</td>
              <td className="px-4 py-3 capitalize text-gray-600">{c.billingCycle}</td>
              <td className="px-4 py-3 font-semibold text-gray-800">
                ${Number(c.amount).toLocaleString()}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {c.periodMonths} {c.periodMonths === '1' ? 'mo' : 'mos'}
              </td>
              <td className="px-4 py-3 text-gray-600">{c.startDate}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS_STYLES[c.status] ?? 'bg-gray-100 text-gray-600'}`}>
                  {c.status}
                </span>
              </td>
              <td className="px-4 py-3 text-center">
                <span className={`text-xs font-medium ${c.autoRenewal ? 'text-green-600' : 'text-gray-400'}`}>
                  {c.autoRenewal ? 'Yes' : 'No'}
                </span>
              </td>
              <td className="px-4 py-3 max-w-[140px]">
                <p className="text-gray-500 truncate text-xs">{c.notes || '—'}</p>
              </td>
              <td className="px-4 py-3 text-right whitespace-nowrap">
                <button
                  onClick={() => onEdit(c)}
                  className="text-brand-600 hover:text-brand-800 font-medium mr-3 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete ${c.name}?`)) onDelete(c.id)
                  }}
                  className="text-red-500 hover:text-red-700 font-medium transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Th({ children, align = 'left' }) {
  return (
    <th className={`px-4 py-3 text-${align}`}>{children}</th>
  )
}
