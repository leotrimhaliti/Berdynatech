import { useState } from 'react'
import './index.css'

function TopNav() {
  return (
    <nav className="top-nav">
      <div className="nav-content">
        <a href="/" className="nav-brand">
          <img src="/berdynalogo.png" alt="BerdynaTech" className="brand-logo" />
        </a>
      </div>
    </nav>
  )
}

const laptops = [
  { id: 1, name: 'MacBook Pro 16"', brand: 'Apple', price: 2499, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80', specs: ['M1 Pro', '16 GB RAM', '512GB SSD', '16" Liquid Retina'], accent: '#a8b0bd' },
  { id: 2, name: 'Dell XPS 15', brand: 'Dell', price: 1899, image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80', specs: ['i7 gen 11', '16 GB RAM', '1TB SSD', '15.6" 4K UHD'], accent: '#5a7da8' },
  { id: 3, name: 'ThinkPad X1 Carbon', brand: 'Lenovo', price: 1599, image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80', specs: ['i7 gen 11', '16 GB RAM', '512GB SSD', '14" FHD'], accent: '#8b6f9e' },
  { id: 4, name: 'MacBook Air M2', brand: 'Apple', price: 1199, image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&q=80', specs: ['M2', '8 GB RAM', '256GB SSD', '13.6" Liquid Retina'], accent: '#c8c2b8' },
  { id: 5, name: 'HP EliteBook 840 G8', brand: 'HP', price: 289.99, image: 'https://images.unsplash.com/photo-1558864559-ed673ba3610b?w=500&q=80', specs: ['i7 gen 10', '16 GB RAM', '512GB SSD', '14" FHD'], accent: '#6b8e9c' },
  { id: 6, name: 'Surface Laptop Studio', brand: 'Microsoft', price: 1499, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80', specs: ['i5 gen 11', '16 GB RAM', '256GB SSD', '14.4" PixelSense'], accent: '#b8a48e' },
];

const brandFilters = ['Të gjitha', 'Apple', 'Dell', 'HP', 'Lenovo', 'Microsoft'];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-hero">
        <h2 className="footer-mark">
          Berdyna<span className="footer-mark-italic">Tech</span>
        </h2>
        <p className="footer-tag">
          Teknologji e zgjedhur. <br />Servisuar në Pejë.
        </p>
      </div>

      <div className="footer-grid">
        <div className="footer-col">
          <h4>Çfarë bëjmë</h4>
          <ul>
            <li>Shitje laptopësh</li>
            <li>Aksesorë & periferi</li>
            <li>Servisim & riparime</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Orari</h4>
          <ul>
            <li><span>Hën, Pre</span><span>09:00 / 18:00</span></li>
            <li><span>Shtunë</span><span>10:00 / 17:00</span></li>
            <li><span>Diel</span><span>Mbyllur</span></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Porosi</h4>
          <ul>
            <li>
              <a href="https://www.instagram.com/berdynatech/" target="_blank" rel="noopener noreferrer">
                Instagram <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href="https://wa.me/38349988833" target="_blank" rel="noopener noreferrer">
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href="tel:+38349988833">
                +383 49 988 833
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Dërgesa</h4>
          <ul>
            <li>Në të gjithë Kosovën</li>
            <li>Zakonisht brenda 24h</li>
            <li>Falas mbi 200€</li>
          </ul>
        </div>
      </div>

      <div className="footer-base">
        <span>© {new Date().getFullYear()} BerdynaTech, Pejë</span>
        <div className="footer-base-links">
          <span>Kushtet</span>
          <span className="footer-dot" aria-hidden="true">·</span>
          <span>Privatësia</span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [search, setSearch] = useState('')
  const [filterBrand, setFilterBrand] = useState('Të gjitha')
  const INSTAGRAM_URL = 'https://www.instagram.com/berdynatech/'

  const filteredLaptops = laptops.filter(laptop => {
    const matchesSearch = laptop.name.toLowerCase().includes(search.toLowerCase())
    const matchesBrand = filterBrand === 'Të gjitha' || laptop.brand === filterBrand
    return matchesSearch && matchesBrand
  })

  return (
    <div className="app-wrapper">
      <TopNav />
      <main className="main-content">
        <section className="hero-section">
          <h1 className="hero-title">
            Teknologjia e fundit.<br />
            <span className="hero-second">Kualitet i <span className="hero-mark-word">garantuar</span>.</span>
          </h1>
          <p className="hero-sub">
            Laptopë, aksesorë dhe servisim. Pajisja jote ideale,
            <span className="hero-sub-strong"> me çmim që e takon.</span>
          </p>
          <div className="actions">
            <button className="btn-primary" onClick={() => document.querySelector('.store-section')?.scrollIntoView({ behavior: 'smooth' })}>
              Shiko produktet
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </button>
            <button className="btn-secondary" onClick={() => window.open('https://www.instagram.com/berdynatech/', '_blank', 'noopener,noreferrer')}>Mëso më shumë</button>
          </div>
          <a href="#store" className="hero-scroll" onClick={(e) => { e.preventDefault(); document.querySelector('.store-section')?.scrollIntoView({ behavior: 'smooth' }); }}>
            <svg width="22" height="44" viewBox="0 0 22 44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 4v34M5 32l6 6 6-6" />
            </svg>
            <span>Zbrit te produktet</span>
          </a>
        </section>

        <section className="store-section" id="store">
          <div className="store-header">
            <h2 className="store-title">Gjej produktin tënd.</h2>
            <p className="store-sub">Pajisje të zgjedhura me kujdes. Secila e provuar para se të dalë te ti.</p>
          </div>

          <div className="store-controls">
            <div className="store-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>
              </svg>
              <input
                type="text"
                placeholder="Kërko model, markë ose specifikim…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="store-chips" role="tablist">
              {brandFilters.map((b) => (
                <button
                  key={b}
                  type="button"
                  role="tab"
                  aria-selected={filterBrand === b}
                  className={`chip ${filterBrand === b ? 'chip-active' : ''}`}
                  onClick={() => setFilterBrand(b)}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="showcase-grid">
            {filteredLaptops.map((laptop, i) => (
              <article
                key={laptop.id}
                className="showcase-card"
                style={{
                  ['--accent' as string]: laptop.accent,
                  animationDelay: `${i * 70}ms`,
                }}
                onClick={() => window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer')}
              >
                <div className="showcase-stage">
                  <span className="showcase-brand">{laptop.brand}</span>
                  <img src={laptop.image} alt={laptop.name} className="showcase-image" />
                </div>
                <div className="showcase-body">
                  <h3 className="showcase-name">{laptop.name}</h3>
                  <ul className="showcase-specs">
                    {laptop.specs.slice(0, 3).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div className="showcase-foot">
                    <div className="showcase-price-block">
                      <span className="showcase-price">{laptop.price.toFixed(0)}€</span>
                    </div>
                    <a
                      className="showcase-cta"
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Kontakto për ${laptop.name} në Instagram`}
                    >
                      <span>Kontakto</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 5l7 7-7 7"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
            {filteredLaptops.length === 0 && (
              <div className="empty-state">
                <span className="empty-mark">∅</span>
                <p>Asnjë produkt nuk përputhet me kërkimin tuaj.</p>
                <button type="button" className="chip chip-active" onClick={() => { setSearch(''); setFilterBrand('Të gjitha'); }}>Pastro filtrat</button>
              </div>
            )}
          </div>
        </section>

        <section className="request-band">
          <div className="request-inner">
            <div className="request-copy">
              <h2 className="request-title">
                S'po e gjen<br />çka kërkon<span className="request-mark">?</span>
              </h2>
              <p className="request-sub">
                Na shkruaj çfarë të duhet. Ne e gjejmë me çmimin më të mirë,
                shpesh të njëjtën ditë.
              </p>
            </div>
            <div className="request-actions">
              <a className="request-channel" href="tel:+38349988833">
                <span className="request-channel-label">Telefono</span>
                <span className="request-channel-value">+383 49 988 833</span>
              </a>
              <a className="request-channel" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                <span className="request-channel-label">Instagram</span>
                <span className="request-channel-value">@berdynatech</span>
              </a>
              <a className="request-channel" href="https://wa.me/38349988833" target="_blank" rel="noopener noreferrer">
                <span className="request-channel-label">WhatsApp</span>
                <span className="request-channel-value">+383 49 988 833</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
