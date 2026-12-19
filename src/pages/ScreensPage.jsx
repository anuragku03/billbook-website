import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { screenDocs } from '../data/content'

export function ScreensPage() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">
            {t({ en: '13 Documented App Screens', hi: '13 डॉक्यूमेंटेड ऐप स्क्रीन्स' })}
          </span>
          <h1>{t({ en: 'App Screens Guide', hi: 'ऐप स्क्रीन्स गाइड' })}</h1>
          <p>
            {t({
              en: 'A structured reference defining every screen inside BillBook / KhataX, what it displays, and the key actions available to merchants.',
              hi: 'BillBook / KhataX ऐप की हर स्क्रीन का संरचित परिचय — क्या दिखता है और कौन-से मुख्य एक्शन उपलब्ध हैं।',
            })}
          </p>
        </div>
      </section>

      <div className="container docs-layout">
        <aside className="docs-sidebar" aria-label="Screens index">
          <p className="docs-sidebar-title">{t({ en: 'On This Page', hi: 'इस पेज पर' })}</p>
          <nav className="docs-nav">
            {screenDocs.map((screen) => (
              <a key={screen.id} href={`#${screen.id}`}>
                {t(screen.title)}
              </a>
            ))}
          </nav>
        </aside>

        <div className="docs-content">
          {screenDocs.map((screen) => (
            <article key={screen.id} id={screen.id} className="doc-block">
              <div className="screen-preview-row">
                <div>
                  <div className="doc-meta">
                    <span className="tag green">{screen.route}</span>
                    {screen.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2>{t(screen.title)}</h2>
                  <p>{t(screen.description)}</p>
                  <h3>{t({ en: 'Key Controls & Behavior', hi: 'मुख्य बटन और कार्य' })}</h3>
                  <ul className="check-list">
                    {screen.highlights.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="phone-mock" aria-hidden="true">
                  <div className="phone-notch" />
                  <div className="phone-bar">
                    <span>{screen.mockBar}</span>
                    <span>₹</span>
                  </div>
                  {screen.mockTiles.map(([heading, sub], idx) => (
                    <div className="phone-tile" key={idx}>
                      <strong>{heading}</strong>
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
