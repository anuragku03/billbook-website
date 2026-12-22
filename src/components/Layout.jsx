import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  FileText,
  Globe,
  Home,
  Info,
  Layers,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

const navItems = [
  { to: '/', label: { en: 'Home', hi: 'होम' }, icon: Home },
  { to: '/features', label: { en: 'Features', hi: 'फीचर्स' }, icon: Layers },
  { to: '/screens', label: { en: 'Screens', hi: 'स्क्रीन्स' }, icon: Smartphone },
  { to: '/usage', label: { en: 'Usage Guide', hi: 'उपयोग गाइड' }, icon: BookOpen },
  { to: '/about', label: { en: 'About', hi: 'हमारे बारे में' }, icon: Info },
  { to: '/privacy-policy', label: { en: 'Privacy', hi: 'प्राइवेसी' }, icon: ShieldCheck },
  { to: '/terms', label: { en: 'Terms', hi: 'नियम व शर्तें' }, icon: FileText },
  { to: '/contact', label: { en: 'Contact', hi: 'संपर्क' }, icon: Mail },
]

export function Layout({ children }) {
  const { lang, toggleLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const [hideQuickNav, setHideQuickNav] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [nearFooter, setNearFooter] = useState(false)
  const lastScrollYRef = useRef(0)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    setHideQuickNav(false)
    lastScrollYRef.current = 0
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      const delta = scrollTop - lastScrollYRef.current

      if (scrollTop <= 72) {
        setHideQuickNav(false)
      } else if (delta > 10) {
        setHideQuickNav(true)
      } else if (delta < -14) {
        setHideQuickNav(false)
      }
      lastScrollYRef.current = scrollTop

      setScrollProgress(progress)
      setIsScrolled(scrollTop > 12)
      setShowBackToTop(scrollTop > 400)
      setNearFooter(docHeight > 0 && docHeight - scrollTop < 220)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <header className={`site-header${isScrolled ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand-link" aria-label={siteConfig.brandName}>
            <span className="brand-badge" aria-hidden="true">₹</span>
            <span className="brand-text-wrap">
              <span className="brand-name">{siteConfig.shortName}</span>
              <span className="brand-sub">{t({ en: 'Docs Hub', hi: 'डॉक्यूमेंटेशन' })}</span>
            </span>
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

        <nav
          className={`mobile-top-nav${hideQuickNav && !menuOpen ? ' hidden' : ''}`}
          aria-label="Quick navigation"
          aria-hidden={hideQuickNav && !menuOpen}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `mobile-top-link${isActive ? ' active' : ''}`}
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        <div
          className="scroll-progress"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        {menuOpen && (
          <div
            className="mobile-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        <nav className={`mobile-nav${menuOpen ? ' open' : ''}`} aria-label="Mobile navigation">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <Icon size={17} />
                <span>{t(item.label)}</span>
              </NavLink>
            )
          })}
        </nav>
      </header>

      <main className="main-content">{children}</main>

      <button
        type="button"
        className={`back-to-top${showBackToTop ? ' visible' : ''}${nearFooter ? ' over-footer' : ''}`}
        onClick={scrollToTop}
        aria-label={t({ en: 'Back to top', hi: 'ऊपर जाएं' })}
        title={t({ en: 'Back to top', hi: 'ऊपर जाएं' })}
      >
        <ArrowUp size={18} />
      </button>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-cta-panel">
            <div className="footer-cta-copy">
              <div className="footer-cta-title">
                {t({
                  en: 'Explore the complete BillBook / KhataX guide',
                  hi: 'BillBook / KhataX की पूरी गाइड देखें',
                })}
              </div>
              <div className="footer-cta-sub">
                {t({
                  en: 'Quick links to product modules, privacy commitments, and official support.',
                  hi: 'ऐप मॉड्यूल, प्राइवेसी जानकारी और आधिकारिक सहायता के लिए त्वरित लिंक।',
                })}
              </div>
            </div>

            <div className="footer-cta-links">
              <Link to="/features" className="footer-pill-link primary">
                {t({ en: 'Features', hi: 'फीचर्स' })}
                <ArrowRight size={14} />
              </Link>
              <Link to="/privacy-policy" className="footer-pill-link">
                {t({ en: 'Privacy Policy', hi: 'प्राइवेसी' })}
              </Link>
              <Link to="/contact" className="footer-pill-link">
                {t({ en: 'Contact', hi: 'संपर्क' })}
              </Link>
            </div>
          </div>

          <div className="footer-grid">
            <div className="footer-brand-block">
              <div className="footer-brand">
                <span className="brand-badge footer-badge" aria-hidden="true">₹</span>
                <span>{siteConfig.brandName}</span>
              </div>
              <p className="footer-muted">
                {t({
                  en: 'Official documentation & info portal for the BillBook / KhataX Android app. All billing, khata, and inventory tools run inside the mobile app.',
                  hi: 'BillBook / KhataX Android ऐप की आधिकारिक डॉक्यूमेंटेशन वेबसाइट। सभी बिलिंग, खाता और इन्वेंटरी सेवाएं मोबाइल ऐप के अंदर काम करती हैं।',
                })}
              </p>
            </div>

            <div className="footer-links-pair">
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
            </div>

            <div className="footer-contact-card">
              <h4>{t({ en: 'Official Contact', hi: 'आधिकारिक संपर्क' })}</h4>
              <div className="footer-contact-actions">
                <a href={`mailto:${siteConfig.supportEmail}`} className="footer-contact-chip">
                  <Mail size={14} />
                  <span>{siteConfig.supportEmail}</span>
                </a>
                <a
                  href={`tel:${siteConfig.supportPhone.replace(/\s+/g, '')}`}
                  className="footer-contact-chip"
                >
                  <Phone size={14} />
                  <span>{siteConfig.supportPhone}</span>
                </a>
                <Link to="/contact" className="footer-contact-chip subtle">
                  <span>{t({ en: 'Open Contact Page', hi: 'संपर्क पेज खोलें' })}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {siteConfig.companyName}. {t({ en: 'All rights reserved.', hi: 'सर्वाधिकार सुरक्षित।' })}</span>
            <span>{t({ en: 'Last updated:', hi: 'अंतिम अपडेट:' })} {siteConfig.lastUpdated}</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
