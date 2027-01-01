import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { CataloguePage } from './features/catalogue/CataloguePage'
import { AdminPage } from './features/admin/AdminPage'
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
      <div className="announcement-bar">
        <span>INDEPENDENT STREETWEAR / TANZANIA</span>
        <span>NOT FINISHED. NOT FORGOTTEN.</span>
        <span>PROGRESS IS PERSONAL</span>
      </div>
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
          <Route path="/shop" element={<CataloguePage language={language} />} />
          <Route path="/admin/*" element={<AdminPage />} />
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
        <div className="hero-copy">
          <p className="eyebrow"><span className="lime-dot" /> {sw ? 'KUTOKA TANZANIA, KWA WANAOENDELEA' : 'MADE IN TANZANIA / FOR THE IN-BETWEEN'}</p>
          <h1>
            {sw ? <>SIJAMALIZA<br /><span>BADO.</span></> : <>NOT<br />FINISHED<span>.</span><br /><em>NOT FORGOTTEN.</em></>}
          </h1>
          <p className="hero-lede">
            {sw
              ? 'Mavazi kwa watu wanaoendelea kujenga ndoto zao.'
              : 'A uniform for the becoming. For dreamers, makers and anyone still figuring it out.'}
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/shop">{sw ? 'Fungua duka' : 'Explore the collection'} <span aria-hidden="true">↗</span></Link>
            <span className="hero-note">{sw ? 'HATUA KWA HATUA' : 'DROP 001 / COMING INTO FOCUS'}</span>
          </div>
        </div>
        <div className="hero-art" aria-label="STILL LOADING progress graphic">
          <div className="art-topline"><span>SL / 001</span><span>IN PROGRESS</span></div>
          <div className="art-emblem">
            <span className="emblem-ring" />
            <span className="emblem-cross">SL</span>
            <span className="emblem-caption">STILL<br />BECOMING</span>
          </div>
          <div className="art-bottomline">
            <div><span>LOADING STATUS</span><strong>72%</strong></div>
            <div className="progress-track"><span /></div>
            <span className="art-coordinate">DAR ES SALAAM · TZ</span>
          </div>
        </div>
        <span className="hero-index">01 — 03</span>
      </section>

      <section className="manifesto-section">
        <div className="manifesto-mark">SL<span>.</span></div>
        <div className="manifesto-copy">
          <p className="section-index">001 / A NOTE TO THE NOT-YET</p>
          <h2>{sw ? 'Bado uko njiani. Hapo ndipo penye maana.' : 'You are not behind. You are becoming.'}</h2>
          <p>
            {sw
              ? 'Kwa watu wanaojenga ndoto zao hatua kwa hatua. Vaa safari yako.'
              : 'For the ones building something before anyone else can see it. Progress is personal. Wear yours.'}
          </p>
        </div>
        <span className="manifesto-aside">MAMBO BADO<br />/ STILL IN MOTION</span>
      </section>

      <section className="collection-preview">
        <div className="collection-heading">
          <div>
            <p className="section-index">THE LOADING COLLECTION / 001</p>
            <h2>{sw ? 'Kila kitu kwa wakati wake.' : 'First things first.'}</h2>
          </div>
          <Link className="text-link" to="/shop">{sw ? 'Fungua duka' : 'Shop all'} <span>↗</span></Link>
        </div>
        <div className="collection-empty">
          <div className="empty-number">001</div>
          <div>
            <strong>{sw ? 'KITU KIZURI KINAKUJA.' : 'SOMETHING GOOD IS LOADING.'}</strong>
            <p>{sw ? 'Bidhaa zitaonekana hapa baada ya kuchapishwa.' : 'The first pieces will appear here once they are ready. No rush. No pretending.'}</p>
          </div>
          <span className="empty-status"><i /> {sw ? 'INAENDELEA' : 'IN THE WORKS'}</span>
        </div>
      </section>

      <section className="closing-banner">
        <p>STILL_LOADING <span>[72%]</span></p>
        <h2>{sw ? 'Ndoto ziko kwenye ujenzi.' : 'Dreams under construction.'}</h2>
        <Link to="/about">OUR STORY <span>↗</span></Link>
      </section>
    </>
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
