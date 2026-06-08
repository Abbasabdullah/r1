import { useState, useEffect } from 'react'

const PLANS = ['Basic', 'Starter', 'Pro', 'Business', 'Enterprise']
const PERIODS = ['1', '3', '6', '12', '24']

export default function CustomerForm({ initial, onSubmit, onCancel, isEdit }) {
  const [form, setForm] = useState(initial)

  useEffect(() => {
    setForm(initial)
  }, [initial])

  function set(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* ── Section: Identity */}
      <fieldset>
        <legend className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Customer Identity
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Full Name" required>
            <input
              type="text"
              value={form.name}
              onChange={e => set('name', e.target.value)}
              placeholder="e.g. Mohammed Al-Rashid"
              className={inputCls}
              required
            />
          </Field>
          <Field label="Email Address" required>
            <input
              type="email"
              value={form.email}
              onChange={e => set('email', e.target.value)}
              placeholder="customer@email.com"
              className={inputCls}
              required
            />
          </Field>
          <Field label="Phone Number">
            <input
              type="tel"
              value={form.phone}
              onChange={e => set('phone', e.target.value)}
              placeholder="+966 50 000 0000"
              className={inputCls}
            />
          </Field>
          <Field label="Status" required>
            <select
              value={form.status}
              onChange={e => set('status', e.target.value)}
              className={inputCls}
            >
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="cancelled">Cancelled</option>
              <option value="trial">Trial</option>
            </select>
          </Field>
        </div>
      </fieldset>

      <Divider />

      {/* ── Section: Subscription */}
      <fieldset>
        <legend className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Subscription Details
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Plan" required>
            <select
              value={form.plan}
              onChange={e => set('plan', e.target.value)}
              className={inputCls}
              required
            >
              <option value="">Select a plan…</option>
              {PLANS.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </Field>
          <Field label="Billing Cycle" required>
            <select
              value={form.billingCycle}
              onChange={e => set('billingCycle', e.target.value)}
              className={inputCls}
            >
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
            </select>
          </Field>
          <Field label="Amount (USD)" required>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
                placeholder="0.00"
                className={inputCls + ' pl-7'}
                required
              />
            </div>
          </Field>
          <Field label="Subscription Period (months)" required>
            <select
              value={form.periodMonths}
              onChange={e => set('periodMonths', e.target.value)}
              className={inputCls}
              required
            >
              <option value="">Select period…</option>
              {PERIODS.map(p => (
                <option key={p} value={p}>
                  {p === '1' ? '1 month' : `${p} months`}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Start Date" required>
            <input
              type="date"
              value={form.startDate}
              onChange={e => set('startDate', e.target.value)}
              className={inputCls}
              required
            />
          </Field>
          <Field label="Auto-Renewal">
            <label className="flex items-center gap-3 mt-2 cursor-pointer select-none">
              <div
                onClick={() => set('autoRenewal', !form.autoRenewal)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  form.autoRenewal ? 'bg-brand-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    form.autoRenewal ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
              <span className="text-sm text-gray-700">
                {form.autoRenewal ? 'Enabled' : 'Disabled'}
              </span>
            </label>
          </Field>
        </div>
      </fieldset>

      <Divider />

      {/* ── Section: Notes */}
      <fieldset>
        <legend className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Notes
        </legend>
        <textarea
          value={form.notes}
          onChange={e => set('notes', e.target.value)}
          rows={3}
          placeholder="Any additional notes about this customer…"
          className={inputCls + ' resize-none'}
        />
      </fieldset>

      {/* ── Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-brand-700 text-white text-sm font-semibold hover:bg-brand-800 transition shadow"
        >
          {isEdit ? 'Save Changes' : 'Add Customer'}
        </button>
      </div>
    </form>
  )
}

function Field({ label, required, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}

function Divider() {
  return <hr className="border-gray-100" />
}

const inputCls =
  'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 ' +
  'focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent ' +
  'placeholder:text-gray-400 transition'
