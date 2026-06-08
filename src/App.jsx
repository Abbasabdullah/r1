import { useState } from 'react'
import CustomerForm from './components/CustomerForm.jsx'
import CustomerTable from './components/CustomerTable.jsx'
import StatsBar from './components/StatsBar.jsx'

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  plan: '',
  billingCycle: 'monthly',
  amount: '',
  startDate: '',
  periodMonths: '',
  status: 'active',
  autoRenewal: true,
  notes: '',
}

export default function App() {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: 'Ali Hassan',
      email: 'ali@example.com',
      phone: '+966 50 123 4567',
      plan: 'Pro',
      billingCycle: 'monthly',
      amount: '199',
      startDate: '2026-01-01',
      periodMonths: '12',
      status: 'active',
      autoRenewal: true,
      notes: 'VIP client',
    },
    {
      id: 2,
      name: 'Sara Ahmed',
      email: 'sara@example.com',
      phone: '+966 55 987 6543',
      plan: 'Basic',
      billingCycle: 'yearly',
      amount: '99',
      startDate: '2026-03-15',
      periodMonths: '6',
      status: 'active',
      autoRenewal: false,
      notes: '',
    },
  ])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  function handleSubmit(data) {
    if (editId !== null) {
      setCustomers(prev =>
        prev.map(c => (c.id === editId ? { ...data, id: editId } : c)),
      )
      setEditId(null)
    } else {
      setCustomers(prev => [...prev, { ...data, id: Date.now() }])
    }
    setForm(EMPTY_FORM)
    setShowForm(false)
  }

  function handleEdit(customer) {
    setForm(customer)
    setEditId(customer.id)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleDelete(id) {
    setCustomers(prev => prev.filter(c => c.id !== id))
  }

  function handleCancel() {
    setForm(EMPTY_FORM)
    setEditId(null)
    setShowForm(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-gray-100">
      {/* Header */}
      <header className="bg-brand-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Magna Dash Lama
            </h1>
            <p className="text-brand-200 text-sm mt-0.5">Customer Subscription Dashboard</p>
          </div>
          <button
            onClick={() => { setShowForm(true); setForm(EMPTY_FORM); setEditId(null) }}
            className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-4 py-2 rounded-lg shadow hover:bg-brand-50 transition"
          >
            <span className="text-lg leading-none">+</span> Add Customer
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats */}
        <StatsBar customers={customers} />

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
            <div className="bg-brand-700 px-6 py-4">
              <h2 className="text-white font-semibold text-lg">
                {editId !== null ? 'Edit Customer' : 'New Customer'}
              </h2>
            </div>
            <div className="p-6">
              <CustomerForm
                initial={form}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isEdit={editId !== null}
              />
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          <div className="bg-brand-700 px-6 py-4 flex items-center justify-between">
            <h2 className="text-white font-semibold text-lg">All Customers</h2>
            <span className="bg-brand-500 text-white text-sm px-3 py-0.5 rounded-full">
              {customers.length} total
            </span>
          </div>
          <CustomerTable
            customers={customers}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  )
}
