import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

type Language = 'en' | 'sw'

const copy = {
  en: {
    shop: 'Shop',
    about: 'About',
    sizeGuide: 'Size guide',
    faq: 'FAQ',
    track: 'Track order',
    cart: 'Cart',
    language: 'EN',
  },
  sw: {
    shop: 'Duka',
    about: 'Kuhusu',
    sizeGuide: 'Mwongozo wa saizi',
    faq: 'Maswali',
    track: 'Fuatilia agizo',
    cart: 'Mkokoteni',
    language: 'SW',
  },
} as const

function Wordmark() {
  return (
    <Link className="wordmark" to="/" aria-label="STILL LOADING. home">
      <span>STILL</span>
      <span>LOADING.</span>
    </Link>
  )
}

function Shell() {
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const text = copy[language]

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <Wordmark />
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
        <nav
          id="primary-navigation"
          className={menuOpen ? 'primary-nav is-open' : 'primary-nav'}
          aria-label="Primary navigation"
        >
          <NavLink to="/shop" onClick={closeMenu}>{text.shop}</NavLink>
          <NavLink to="/about" onClick={closeMenu}>{text.about}</NavLink>
          <NavLink to="/size-guide" onClick={closeMenu}>{text.sizeGuide}</NavLink>
          <NavLink to="/track" onClick={closeMenu}>{text.track}</NavLink>
          <div className="mobile-menu-tools">
            <button
              type="button"
              className="language-button"
              onClick={() => setLanguage((current) => current === 'en' ? 'sw' : 'en')}
            >
              {text.language}
            </button>
            <Link className="cart-button" to="/cart" onClick={closeMenu}>
              {text.cart}<span>0</span>
            </Link>
          </div>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="language-button"
            aria-label="Switch language"
            onClick={() => setLanguage((current) => current === 'en' ? 'sw' : 'en')}
          >
            {text.language}
          </button>
          <Link className="cart-button" to="/cart">{text.cart}<span>0</span></Link>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/shop" element={<Shop language={language} />} />
          <Route path="/about" element={<TextPage title={language === 'en' ? 'Built in progress.' : 'Tumejengwa hatua kwa hatua.'} />} />
          <Route path="/size-guide" element={<TextPage title={language === 'en' ? 'Size guide' : 'Mwongozo wa saizi'} />} />
          <Route path="/faq" element={<TextPage title="FAQ / Maswali" />} />
          <Route path="/track" element={<Track language={language} />} />
          <Route path="/cart" element={<TextPage title={language === 'en' ? 'Cart' : 'Mkokoteni'} />} />
          <Route path="/policies/:policy" element={<Policy />} />
          <Route path="*" element={<TextPage title={language === 'en' ? 'Page not found' : 'Ukurasa haupatikani'} />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <Wordmark />
        <p>NOT FINISHED. NOT FORGOTTEN.</p>
        <nav aria-label="Footer navigation">
          <Link to="/faq">{text.faq}</Link>
          <Link to="/policies/delivery">Delivery</Link>
          <Link to="/policies/returns">Returns</Link>
          <Link to="/policies/privacy">Privacy</Link>
        </nav>
      </footer>
    </div>
  )
}

function Home({ language }: { language: Language }) {
  const sw = language === 'sw'
  return (
    <>
      <section className="hero-section">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">INDEPENDENT STREETWEAR / TANZANIA</p>
          <h1>{sw ? 'Sijamaliza bado.' : 'NOT FINISHED.'}<br /><span>{sw ? 'Siimesahau.' : 'NOT FORGOTTEN.'}</span></h1>
          <p className="hero-lede">
            {sw
              ? 'Mavazi kwa watu wanaoendelea kujenga ndoto zao.'
              : 'For creative people, dreamers and independent thinkers.'}
          </p>
          <Link className="primary-button" to="/shop">{sw ? 'Fungua duka' : 'Enter the shop'} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="progress-sign" aria-hidden="true">
          <span>STILL_LOADING</span>
          <strong>72%</strong>
        </div>
      </section>

      <section className="manifesto-section">
        <p className="section-index">001 / PROGRESS IS PERSONAL</p>
        <h2>{sw ? 'Kwa watu ambao bado wako njiani.' : 'For the ones still becoming.'}</h2>
        <p>
          {sw
            ? 'Tunaunda mavazi kwa hatua. Si tu ya kuvaa — ni utambulisho unaoendelea kukua.'
            : 'We make for the in-between. The unfinished. The future-facing. Different by design.'}
        </p>
      </section>

      <section className="collection-preview">
        <div>
          <p className="section-index">THE LOADING COLLECTION / 001</p>
          <h2>{sw ? 'Duka bado linaandaliwa.' : 'The collection is loading.'}</h2>
          <p>{sw ? 'Bidhaa halisi zitaongezwa na mmiliki.' : 'Real products will appear here when the owner publishes them.'}</p>
          <Link className="text-link" to="/shop">{sw ? 'Tazama duka' : 'View shop'} →</Link>
        </div>
      </section>
    </>
  )
}

function Shop({ language }: { language: Language }) {
  const sw = language === 'sw'
  return (
    <section className="content-page">
      <p className="section-index">SHOP / ALL PRODUCTS</p>
      <h1>{sw ? 'Duka' : 'Shop'}</h1>
      <div className="empty-state">
        <strong>LOADING / 072</strong>
        <p>{sw ? 'Hakuna bidhaa zilizochapishwa bado.' : 'No products have been published yet.'}</p>
      </div>
    </section>
  )
}

function Track({ language }: { language: Language }) {
  const sw = language === 'sw'
  return (
    <section className="content-page narrow">
      <p className="section-index">ORDER STATUS</p>
      <h1>{sw ? 'Fuatilia agizo' : 'Track your order'}</h1>
      <form className="tracking-form" onSubmit={(event) => event.preventDefault()}>
        <label>
          {sw ? 'Namba ya agizo' : 'Order number'}
          <input name="order" required placeholder="SL-000000" />
        </label>
        <label>
          {sw ? 'Namba ya simu' : 'Phone number'}
          <input name="phone" required inputMode="tel" placeholder="+255..." />
        </label>
        <button className="primary-button" type="submit">{sw ? 'Fuatilia' : 'Track order'}</button>
      </form>
    </section>
  )
}

function TextPage({ title }: { title: string }) {
  return (
    <section className="content-page">
      <p className="section-index">STILL LOADING.</p>
      <h1>{title}</h1>
      <p className="coming-copy">This page is being prepared. Business details will be added only after owner review.</p>
    </section>
  )
}

function Policy() {
  return <TextPage title="Policy" />
}

export default function App() {
  return <Shell />
}
