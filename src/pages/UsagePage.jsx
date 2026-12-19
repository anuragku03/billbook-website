import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { faqs, usageSteps } from '../data/content'

const stepScreenLinks = {
  setup: { to: '/screens#onboarding-pin', label: { en: 'Onboarding & PIN', hi: 'ऑनबोर्डिंग और PIN' } },
  'add-stock': { to: '/screens#stock-services', label: { en: 'Inventory & Services', hi: 'इन्वेंटरी और सर्विसेज़' } },
  'create-bill': { to: '/screens#billing-voice', label: { en: 'Billing Cart & Voice', hi: 'बिलिंग कार्ट व वॉइस' } },
  'khata-recovery': { to: '/screens#khata', label: { en: 'Khata & Collection Hub', hi: 'खाता व कलेक्शन हब' } },
  'cashbook-close': { to: '/screens#cashbook', label: { en: 'Cashbook & Day Close', hi: 'कैशबुक व डे-क्लोज़' } },
  'reports-backup': { to: '/screens#reports-gst', label: { en: 'Reports & GST Exports', hi: 'रिपोर्ट और GST एक्सपोर्ट' } },
}

const sectionIds = [
  ...usageSteps.map((s) => s.id),
  'supported-languages',
  'faq',
]

export function UsagePage() {
  const { t } = useLanguage()
  const [openFaq, setOpenFaq] = useState(0)
  const [activeId, setActiveId] = useState(sectionIds[0] || '')

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-96px 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">{t({ en: 'Documentation', hi: 'डॉक्यूमेंटेशन' })}</span>
          <h1>{t({ en: 'App Usage Guide & FAQ', hi: 'ऐप उपयोग गाइड और FAQ' })}</h1>
          <p>
            {t({
              en: 'Follow this step-by-step guide to set up your shop, generate bills, manage udhaar, reconcile your daily cash drawer, and back up your records safely.',
              hi: 'अपनी दुकान सेटअप करने, बिल बनाने, उधार मैनेज करने, रोज़ का गल्ला मिलाने और सुरक्षित बैकअप लेने की चरण-दर-चरण गाइड।',
            })}
          </p>
        </div>
      </section>

      <div className="container docs-layout">
        <aside className="docs-sidebar" aria-label="Usage guide sections">
          <p className="docs-sidebar-title">{t({ en: 'Workflow Steps', hi: 'मुख्य चरण' })}</p>
          <nav className="docs-nav">
            {usageSteps.map((step) => (
              <a
                key={step.id}
                href={`#${step.id}`}
                className={activeId === step.id ? 'active' : undefined}
                onClick={() => setActiveId(step.id)}
              >
                {t(step.title)}
              </a>
            ))}
            <a
              href="#supported-languages"
              className={activeId === 'supported-languages' ? 'active' : undefined}
              onClick={() => setActiveId('supported-languages')}
            >
              {t({ en: 'Supported Languages', hi: 'उपलब्ध भाषाएँ' })}
            </a>
            <a
              href="#faq"
              className={activeId === 'faq' ? 'active' : undefined}
              onClick={() => setActiveId('faq')}
            >
              {t({ en: 'FAQ', hi: 'सामान्य प्रश्न (FAQ)' })}
            </a>
          </nav>
        </aside>

        <div className="docs-content">
          <div className="doc-block">
            <div className="timeline-line">
              {usageSteps.map((step, idx) => {
                const screenLink = stepScreenLinks[step.id]
                return (
                  <section
                    key={step.id}
                    id={step.id}
                    style={{ scrollMarginTop: 'calc(var(--header-height) + 22px)' }}
                  >
                    <div className="step-item">
                      <div className="step-num" aria-hidden="true">
                        {idx + 1}
                      </div>
                      <div
                        style={{
                          paddingBottom: idx < usageSteps.length - 1 ? 18 : 0,
                          borderBottom:
                            idx < usageSteps.length - 1 ? '1px solid var(--border)' : 'none',
                        }}
                      >
                        <h2 style={{ marginBottom: 6 }}>{t(step.title)}</h2>
                        <p style={{ marginBottom: screenLink ? 12 : 0 }}>{t(step.body)}</p>
                        {screenLink && (
                          <Link
                            to={screenLink.to}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 5,
                              fontSize: '0.88rem',
                              fontWeight: 600,
                              color: 'var(--trust-green-dark)',
                            }}
                          >
                            <span>
                              {t({ en: 'Open Screen Guide', hi: 'स्क्रीन गाइड खोलें' })} —{' '}
                              {t(screenLink.label)}
                            </span>
                            <ArrowRight size={15} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </section>
                )
              })}
            </div>
          </div>

          <section id="supported-languages" className="doc-block">
            <h2>{t({ en: 'Supported App Languages', hi: 'ऐप में उपलब्ध भाषाएँ' })}</h2>
            <p>
              {t({
                en: 'Merchants can switch the mobile app language anytime from Onboarding or More → Settings:',
                hi: 'आप ऑनबोर्डिंग या More → Settings से कभी भी ऐप की भाषा बदल सकते हैं:',
              })}
            </p>
            <div className="table-wrap">
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>{t({ en: 'Language', hi: 'भाषा' })}</th>
                    <th>{t({ en: 'Native Label', hi: 'मूल नाम' })}</th>
                    <th>{t({ en: 'Code', hi: 'कोड' })}</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Hindi', 'हिंदी', 'hi'],
                    ['English', 'English', 'en'],
                    ['Hinglish', 'Hinglish', 'hinglish'],
                    ['Marathi', 'मराठी', 'mr'],
                    ['Gujarati', 'ગુજરાતી', 'gu'],
                    ['Tamil', 'தமிழ்', 'ta'],
                    ['Telugu', 'తెలుగు', 'te'],
                    ['Bengali', 'বাংলা', 'bn'],
                    ['Kannada', 'ಕನ್ನಡ', 'kn'],
                    ['Punjabi', 'ਪੰਜਾਬੀ', 'pa'],
                  ].map(([name, native, code]) => (
                    <tr key={code}>
                      <td style={{ fontWeight: 500, color: 'var(--ink)' }}>{name}</td>
                      <td>{native}</td>
                      <td>
                        <span className="code-chip">{code}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="faq" className="doc-block">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <HelpCircle size={20} />
              {t({ en: 'Frequently Asked Questions', hi: 'अक्सर पूछे जाने वाले सवाल' })}
            </h2>
            <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx
                const answerId = `faq-answer-${idx}`
                return (
                  <div key={idx} className={`faq-item${isOpen ? ' open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{t(item.q)}</span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          transition: 'transform 0.2s ease',
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div id={answerId} className="faq-answer" role="region">
                        <p style={{ marginBottom: 0 }}>{t(item.a)}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <p style={{ marginTop: 18, marginBottom: 0 }}>
              {t({ en: 'Need more help?', hi: 'और मदद चाहिए?' })}{' '}
              <Link to="/contact" style={{ color: 'var(--trust-green)', fontWeight: 600 }}>
                {t({ en: 'Visit the Contact Page →', hi: 'संपर्क पेज पर जाएं →' })}
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
