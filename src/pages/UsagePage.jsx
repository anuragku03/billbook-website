import React from 'react'
import { Link } from 'react-router-dom'
import { HelpCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { faqs, usageSteps } from '../data/content'

export function UsagePage() {
  const { t } = useLanguage()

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
              <a key={step.id} href={`#${step.id}`}>
                {t(step.title)}
              </a>
            ))}
            <a href="#supported-languages">{t({ en: 'Supported Languages', hi: 'उपलब्ध भाषाएँ' })}</a>
            <a href="#faq">{t({ en: 'FAQ', hi: 'सामान्य प्रश्न (FAQ)' })}</a>
          </nav>
        </aside>

        <div className="docs-content">
          {usageSteps.map((step, idx) => (
            <section key={step.id} id={step.id} className="doc-block">
              <div className="step-item">
                <div className="step-num">{idx + 1}</div>
                <div>
                  <h2 style={{ marginBottom: 6 }}>{t(step.title)}</h2>
                  <p style={{ marginBottom: 0 }}>{t(step.body)}</p>
                </div>
              </div>
            </section>
          ))}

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
                      <td>{name}</td>
                      <td>{native}</td>
                      <td><span className="code-chip">{code}</span></td>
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
            <div style={{ display: 'grid', gap: 16, marginTop: 14 }}>
              {faqs.map((item, idx) => (
                <div key={idx} className="card paper">
                  <h3>{t(item.q)}</h3>
                  <p>{t(item.a)}</p>
                </div>
              ))}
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
