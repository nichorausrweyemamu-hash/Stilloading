import { useState, type FormEvent } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'

type ProductDraft = {
  name: string
  nameSw: string
  sku: string
  price: string
  currency: 'TZS' | 'USD'
  customisable: boolean
  status: 'draft' | 'published'
}

const emptyDraft: ProductDraft = {
  name: '',
  nameSw: '',
  sku: '',
  price: '',
  currency: 'TZS',
  customisable: false,
  status: 'draft',
}

export function AdminPage() {
  return (
    <section className="admin-shell">
      <aside className="admin-nav" aria-label="Admin navigation">
        <p className="section-index">PRIVATE OWNER</p>
        <NavLink to="/admin" end>Overview</NavLink>
        <NavLink to="/admin/products">Products</NavLink>
        <NavLink to="/admin/inventory">Inventory</NavLink>
        <NavLink to="/admin/orders">Orders</NavLink>
      </aside>
      <div className="admin-content">
        <Routes>
          <Route index element={<AdminOverview />} />
          <Route path="products" element={<ProductsAdmin />} />
          <Route path="inventory" element={<SetupPanel title="Inventory" />} />
          <Route path="orders" element={<SetupPanel title="Orders" />} />
          <Route path="*" element={<SetupPanel title="Admin page" />} />
        </Routes>
      </div>
    </section>
  )
}

function AdminOverview() {
  return (
    <section>
      <p className="section-index">ADMIN / OVERVIEW</p>
      <h1>Owner control panel</h1>
      <div className="setup-banner">
        <strong>Firebase setup required</strong>
        <p>Authentication and protected business records are not configured yet. No live owner access or data is active.</p>
      </div>
      <div className="admin-grid">
        <SetupCard label="New orders" />
        <SetupCard label="Awaiting payment" />
        <SetupCard label="Custom requests" />
        <SetupCard label="Stock alerts" />
      </div>
    </section>
  )
}

function SetupCard({ label }: { label: string }) {
  return (
    <article className="admin-card">
      <p>{label}</p>
      <strong>—</strong>
      <span>Unavailable until Firebase is connected</span>
    </article>
  )
}

function SetupPanel({ title }: { title: string }) {
  return (
    <section>
      <p className="section-index">PRIVATE OWNER</p>
      <h1>{title}</h1>
      <div className="setup-banner">
        <strong>Not connected</strong>
        <p>This operational module requires Firebase Authentication and the approved data model.</p>
      </div>
    </section>
  )
}

function ProductsAdmin() {
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft)
  const [message, setMessage] = useState('')

  const update = (field: keyof ProductDraft, value: string | boolean) => {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('Product persistence is unavailable until Firebase setup is completed.')
  }

  return (
    <section>
      <p className="section-index">ADMIN / PRODUCTS</p>
      <h1>Products</h1>
      <div className="setup-banner">
        <strong>Product creation is gated</strong>
        <p>The form is a Phase 2 foundation only. It does not publish, store or imply sample products.</p>
      </div>
      <form className="product-form" onSubmit={submit}>
        <label>
          English name
          <input value={draft.name} onChange={(event) => update('name', event.target.value)} required />
        </label>
        <label>
          Swahili name
          <input value={draft.nameSw} onChange={(event) => update('nameSw', event.target.value)} />
        </label>
        <label>
          Product code / SKU
          <input value={draft.sku} onChange={(event) => update('sku', event.target.value)} required />
        </label>
        <label>
          Price
          <input value={draft.price} onChange={(event) => update('price', event.target.value)} inputMode="decimal" required />
        </label>
        <label>
          Currency
          <select value={draft.currency} onChange={(event) => update('currency', event.target.value)}>
            <option value="TZS">TZS</option>
            <option value="USD">USD</option>
          </select>
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={draft.customisable}
            onChange={(event) => update('customisable', event.target.checked)}
          />
          Customisation enabled
        </label>
        <button type="submit" className="primary-button">Save as draft</button>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>
    </section>
  )
}
