import { useMemo, useState } from 'react'

interface CataloguePageProps {
  language: 'en' | 'sw'
}

export function CataloguePage({ language }: CataloguePageProps) {
  const [query, setQuery] = useState('')
  const [availability, setAvailability] = useState('all')
  const sw = language === 'sw'

  const hasSearch = useMemo(() => query.trim().length > 0 || availability !== 'all', [query, availability])

  return (
    <section className="catalogue-page">
      <header className="catalogue-header">
        <p className="section-index">SHOP / ALL PRODUCTS</p>
        <h1>{sw ? 'Duka' : 'Shop'}</h1>
      </header>

      <form className="catalogue-controls" onSubmit={(event) => event.preventDefault()}>
        <label>
          {sw ? 'Tafuta' : 'Search'}
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={sw ? 'Jina, SKU au neno...' : 'Name, SKU or keyword...'}
          />
        </label>
        <label>
          {sw ? 'Upatikanaji' : 'Availability'}
          <select value={availability} onChange={(event) => setAvailability(event.target.value)}>
            <option value="all">{sw ? 'Zote' : 'All'}</option>
            <option value="available">{sw ? 'Inapatikana' : 'Available'}</option>
            <option value="low">{sw ? 'Hisa chache' : 'Low stock'}</option>
            <option value="sold-out">{sw ? 'Imeisha' : 'Sold out'}</option>
          </select>
        </label>
      </form>

      <div className="empty-state">
        <strong>{hasSearch ? 'NO MATCHES / 000' : 'CATALOGUE / 000'}</strong>
        <p>
          {hasSearch
            ? (sw ? 'Hakuna bidhaa inayolingana na uchujaji huu.' : 'No published products match this view.')
            : (sw ? 'Hakuna bidhaa zilizochapishwa bado.' : 'No products have been published yet.')}
        </p>
        {hasSearch && (
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setQuery('')
              setAvailability('all')
            }}
          >
            {sw ? 'Ondoa vichujio' : 'Clear filters'}
          </button>
        )}
      </div>
    </section>
  )
}
