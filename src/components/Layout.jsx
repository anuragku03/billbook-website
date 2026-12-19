import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Globe, Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

const navItems = [
  { to: '/', label: { en: 'Home', hi: 'होम' } },
  { to: '/features', label: { en: 'Features', hi: 'फीचर्स' } },
  { to: '/screens', label: { en: 'Screens', hi: 'स्क्रीन्स' } },
  { to: '/usage', label: { en: 'Usage Guide', hi: 'उपयोग गाइड' } },
  { to: '/about', label: { en: 'About', hi: 'हमारे बारे में' } },
  { to: '/privacy-policy', label: { en: 'Privacy', hi: 'प्राइवेसी' } },
  { to: '/terms', label: { en: 'Terms', hi: 'नियम व शर्तें' } },
  { to: '/contact', label: { en: 'Contact', hi: 'संपर्क' } },
]

export function Layout({ children }) {
  const { lang, toggleLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label={siteConfig.brandName}>
            <span className="brand-badge">₹</span>
            <span>{siteConfig.shortName}</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {t(item.label)}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label="Toggle language"
            >
              <Globe size={15} />
              <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <nav className={`mobile-nav${menuOpen ? ' open' : ''}`} aria-label="Mobile navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">{siteConfig.brandName}</div>
              <p className="footer-muted">
                {t({
                  en: 'Official documentation and information website for the BillBook / KhataX Android application. All billing, ledger, and inventory services operate inside the mobile app.',
                  hi: 'BillBook / KhataX Android ऐप की आधिकारिक डॉक्यूमेंटेशन और जानकारी वेबसाइट। सभी बिलिंग, खाता और इन्वेंटरी सेवाएं मोबाइल ऐप के अंदर काम करती हैं।',
                })}
              </p>
            </div>

            <div className="footer-col">
              <h4>{t({ en: 'Documentation', hi: 'डॉक्यूमेंटेशन' })}</h4>
              <ul>
                <li><Link to="/features">{t({ en: 'Features & Services', hi: 'फीचर्स और सेवाएं' })}</Link></li>
                <li><Link to="/screens">{t({ en: 'Screens Guide', hi: 'स्क्रीन्स गाइड' })}</Link></li>
                <li><Link to="/usage">{t({ en: 'Usage Guide', hi: 'उपयोग गाइड' })}</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>{t({ en: 'Company & Legal', hi: 'कंपनी और कानूनी' })}</h4>
              <ul>
                <li><Link to="/about">{t({ en: 'About Us', hi: 'हमारे बारे में' })}</Link></li>
                <li><Link to="/privacy-policy">{t({ en: 'Privacy Policy', hi: 'प्राइवेसी पॉलिसी' })}</Link></li>
                <li><Link to="/terms">{t({ en: 'Terms & Conditions', hi: 'नियम व शर्तें' })}</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>{t({ en: 'Official Contact', hi: 'आधिकारिक संपर्क' })}</h4>
              <ul>
                <li><Link to="/contact">{t({ en: 'Contact Page', hi: 'संपर्क पेज' })}</Link></li>
                <li><a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a></li>
                <li><span className="footer-muted">{siteConfig.supportPhone}</span></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {siteConfig.companyName}. {t({ en: 'All rights reserved.', hi: 'सर्वाधिकार सुरक्षित।' })}</span>
            <span>{t({ en: 'Last updated:', hi: 'अंतिम अपडेट:' })} {siteConfig.lastUpdated} · App ID: {siteConfig.appPackage}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
