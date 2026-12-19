import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, FileText } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

const sections = [
  { id: 'website-purpose', num: '01', label: { en: '1. Purpose of Website', hi: '1. वेबसाइट का उद्देश्य' } },
  { id: 'merchant-responsibility', num: '02', label: { en: '2. Backups & Responsibility', hi: '2. बैकअप व ज़िम्मेदारी' } },
  { id: 'gst-disclaimer', num: '03', label: { en: '3. GST & Tax Disclaimer', hi: '3. GST व टैक्स अस्वीकरण' } },
  { id: 'third-party-modules', num: '04', label: { en: '4. Third-Party Add-Ons', hi: '4. थर्ड-पार्टी ऐड-ऑन' } },
  { id: 'updates', num: '05', label: { en: '5. Updates to Terms', hi: '5. नियमों में बदलाव' } },
  { id: 'legal-contact', num: '06', label: { en: '6. Legal Contact', hi: '6. कानूनी संपर्क' } },
]

export function TermsPage() {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState(sections[0].id)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: 0 }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">
            <FileText size={14} />
            {t({ en: 'Last Updated:', hi: 'अंतिम अपडेट:' })} {siteConfig.lastUpdated}
          </span>
          <h1>{t({ en: 'Terms & Conditions', hi: 'नियम व शर्तें' })}</h1>
          <p>
            {t({
              en: `Terms governing the use of this informational website and the ${siteConfig.brandName} Android application.`,
              hi: `इस जानकारी वेबसाइट और ${siteConfig.brandName} Android ऐप के उपयोग से जुड़े नियम और शर्तें।`,
            })}
          </p>
        </div>
      </section>

      <div className="container docs-layout">
        <aside className="docs-sidebar" aria-label={t({ en: 'Terms table of contents', hi: 'नियमों की सूची' })}>
          <p className="docs-sidebar-title">{t({ en: 'On This Page', hi: 'इस पेज पर' })}</p>
          <nav className="docs-nav">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={activeId === section.id ? 'active' : undefined}
                onClick={() => setActiveId(section.id)}
              >
                {t(section.label)}
              </a>
            ))}
          </nav>
        </aside>

        <div className="docs-content">
          <section id="website-purpose" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 01', hi: 'अनुभाग 01' })}</span>
            </div>
            <h2>{t({ en: '1. Purpose of This Website', hi: '1. इस वेबसाइट का उद्देश्य' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({
                en: 'This website is provided solely for public documentation, product overview, screen explanations, privacy disclosures, and official contact details. It does not offer online invoicing, payment processing, or ledger hosting directly in the browser.',
                hi: 'यह वेबसाइट केवल जानकारी, डॉक्यूमेंटेशन, स्क्रीन्स परिचय, प्राइवेसी पॉलिसी और संपर्क विवरण के लिए है। यहाँ सीधे ऑनलाइन बिलिंग या पेमेंट प्रोसेसिंग नहीं होती।',
              })}
            </p>
          </section>

          <section id="merchant-responsibility" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 02', hi: 'अनुभाग 02' })}</span>
            </div>
            <h2>{t({ en: '2. Merchant Responsibility & Backups', hi: '2. व्यापारी की ज़िम्मेदारी और बैकअप' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({
                en: 'Because the Android app stores data locally on your device by default, merchants are responsible for maintaining periodic JSON backups (or configuring an approved cloud backup endpoint) and securing their device with a strong PIN/screen lock.',
                hi: 'चूँकि ऐप डिफ़ॉल्ट रूप से डेटा आपके फोन में सेव करता है, इसलिए नियमित JSON बैकअप लेना और डिवाइस पर मजबूत PIN/स्क्रीन लॉक रखना उपयोगकर्ता की ज़िम्मेदारी है।',
              })}
            </p>
          </section>

          <section id="gst-disclaimer" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 03', hi: 'अनुभाग 03' })}</span>
              <span className="tag">{t({ en: 'Important', hi: 'महत्वपूर्ण' })}</span>
            </div>
            <h2>{t({ en: '3. GST, Tax & Accounting Disclaimer', hi: '3. GST, टैक्स और अकाउंटिंग अस्वीकरण' })}</h2>
            <div className="amber-banner" role="note" style={{ marginTop: 14 }}>
              <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: 2, color: 'var(--amber-dark)' }} />
              <div style={{ display: 'grid', gap: 6 }}>
                <strong style={{ color: '#78350f', fontSize: '0.96rem' }}>
                  {t({ en: 'Important Disclaimer — Verify Before Filing', hi: 'महत्वपूर्ण अस्वीकरण — फाइलिंग से पहले जांच करें' })}
                </strong>
                <p style={{ marginBottom: 0, color: '#451a03', fontSize: '0.93rem' }}>
                  {t({
                    en: 'BillBook / KhataX provides calculation helpers, GST summaries, and GSTR-1/GSTR-3B JSON export tools to assist merchants. It is not a substitute for certified accounting, legal, or tax advice. Always verify tax rates, HSN/SAC codes, and filing exports with a qualified Chartered Accountant (CA) before submitting returns.',
                    hi: 'BillBook / KhataX में उपलब्ध GST सारांश और GSTR-1/GSTR-3B JSON एक्सपोर्ट केवल सहायता के लिए हैं। रिटर्न फाइल करने से पहले कृपया हमेशा किसी योग्य चार्टर्ड अकाउंटेंट (CA) से टैक्स दरों और रिपोर्ट की जांच करा लें।',
                  })}
                </p>
              </div>
            </div>
          </section>

          <section id="third-party-modules" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 04', hi: 'अनुभाग 04' })}</span>
            </div>
            <h2>{t({ en: '4. Optional Third-Party & Add-On Modules', hi: '4. वैकल्पिक थर्ड-पार्टी व ऐड-ऑन मॉड्यूल' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({
                en: 'Optional integrations (such as WhatsApp sharing, SMS apps, Bluetooth printers, configurable API servers, or add-on modules like Business Loans, Shop Insurance, Soundbox/AlertPay, and BizAnalyst) are governed by their respective providers’ terms and availability.',
                hi: 'वैकल्पिक इंटीग्रेशन (WhatsApp, SMS, ब्लूटूथ प्रिंटर, कॉन्फ़िगरेबल सर्वर, Loans, Insurance, Soundbox/AlertPay और BizAnalyst) अपने-अपने प्रदाताओं के नियमों और उपलब्धता के अधीन हैं।',
              })}
            </p>
          </section>

          <section id="updates" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 05', hi: 'अनुभाग 05' })}</span>
            </div>
            <h2>{t({ en: '5. Updates to Terms', hi: '5. नियमों में बदलाव' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({
                en: 'We may update these terms and the documentation pages as new features are released. Continued use of the app or website constitutes acceptance of the latest published version.',
                hi: 'नए फीचर्स आने पर हम इन नियमों और डॉक्यूमेंटेशन पेज को अपडेट कर सकते हैं। उपयोग जारी रखने का अर्थ नवीनतम नियमों की स्वीकृति माना जाएगा।',
              })}
            </p>
          </section>

          <section id="legal-contact" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 06', hi: 'अनुभाग 06' })}</span>
            </div>
            <h2>{t({ en: '6. Contact for Legal or Terms Inquiries', hi: '6. कानूनी पूछताछ के लिए संपर्क' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({ en: 'Reach us at', hi: 'हमसे संपर्क करें:' })}{' '}
              <a href={`mailto:${siteConfig.supportEmail}`} style={{ color: 'var(--trust-green)', fontWeight: 600 }}>
                {siteConfig.supportEmail}
              </a>{' '}
              — {siteConfig.companyName}.{' '}
              <Link to="/privacy-policy" style={{ color: 'var(--trust-green)', fontWeight: 600 }}>
                {t({ en: 'Read Privacy Policy →', hi: 'प्राइवेसी पॉलिसी पढ़ें →' })}
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
