import React, { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, CheckCircle2, Search, WifiOff, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { screenDocs } from '../data/content'

export function ScreensPage() {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(screenDocs[0]?.id || '')

  const filteredScreens = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return screenDocs
    return screenDocs.filter((screen) => {
      const haystack = [
        screen.title.en,
        screen.title.hi,
        screen.route,
        screen.description.en,
        screen.description.hi,
        ...screen.tags,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query])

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

    filteredScreens.forEach((screen) => {
      const el = document.getElementById(screen.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [filteredScreens])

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

          <div
            style={{
              position: 'relative',
              marginBottom: 12,
            }}
          >
            <Search
              size={14}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--ink-muted)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t({ en: 'Filter 13 screens...', hi: '13 स्क्रीन्स खोजें...' })}
              aria-label={t({ en: 'Filter screens list', hi: 'स्क्रीन्स सूची फ़िल्टर करें' })}
              style={{
                width: '100%',
                padding: '7px 28px 7px 30px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                background: 'var(--paper)',
                color: 'var(--ink)',
                fontSize: '0.84rem',
                fontFamily: 'inherit',
                outline: 'none',
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t({ en: 'Clear search', hi: 'खोज हटाएं' })}
                style={{
                  position: 'absolute',
                  right: 6,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--ink-muted)',
                  cursor: 'pointer',
                  padding: 2,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <nav className="docs-nav">
            {filteredScreens.map((screen) => (
              <a
                key={screen.id}
                href={`#${screen.id}`}
                className={activeId === screen.id ? 'active' : undefined}
                onClick={() => setActiveId(screen.id)}
              >
                {t(screen.title)}
              </a>
            ))}
            {filteredScreens.length === 0 && (
              <p
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--ink-muted)',
                  padding: '6px 10px',
                  margin: 0,
                }}
              >
                {t({ en: 'No matching screens.', hi: 'कोई स्क्रीन नहीं मिली।' })}
              </p>
            )}
          </nav>
        </aside>

        <div className="docs-content">
          {filteredScreens.length === 0 && (
            <div className="doc-block" style={{ textAlign: 'center', padding: 36 }}>
              <h2 style={{ marginBottom: 6 }}>
                {t({ en: 'No screens match your search', hi: 'खोज से कोई स्क्रीन मेल नहीं खाई' })}
              </h2>
              <p style={{ marginBottom: 16 }}>
                {t({
                  en: 'Try searching by keywords like Khata, GST, Voice, Cashbook, OCR, or PIN.',
                  hi: 'Khata, GST, Voice, Cashbook, OCR या PIN जैसे शब्द आज़माएं।',
                })}
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setQuery('')}
              >
                {t({ en: 'Show all 13 screens', hi: 'सभी 13 स्क्रीन्स दिखाएं' })}
              </button>
            </div>
          )}

          {filteredScreens.map((screen, index) => {
            const prevScreen = filteredScreens[index - 1]
            const nextScreen = filteredScreens[index + 1]
            return (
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
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.62rem',
                        color: 'var(--ink-muted)',
                        fontWeight: 600,
                        marginBottom: 6,
                        padding: '0 2px',
                      }}
                    >
                      <span>09:41</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                        <WifiOff size={9} />
                        {t({ en: 'Offline', hi: 'ऑफलाइन' })}
                      </span>
                    </div>
                    <div className="phone-bar">
                      <span>{screen.mockBar}</span>
                      <span>₹</span>
                    </div>
                    {screen.mockTiles.map(([heading, sub], idx) => (
                      <div className="phone-tile" key={idx}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 4,
                            marginBottom: 2,
                          }}
                        >
                          <strong style={{ fontSize: '0.73rem' }}>{heading}</strong>
                          {idx === 0 && screen.tags[0] && (
                            <span
                              style={{
                                fontSize: '0.58rem',
                                fontWeight: 700,
                                color: 'var(--trust-green-dark)',
                                background: 'var(--trust-green-soft)',
                                padding: '1px 5px',
                                borderRadius: 999,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {screen.tags[0]}
                            </span>
                          )}
                        </div>
                        <span style={{ fontSize: '0.69rem' }}>{sub}</span>
                      </div>
                    ))}
                    <div
                      style={{
                        width: 48,
                        height: 3,
                        borderRadius: 999,
                        background: '#262e29',
                        opacity: 0.18,
                        margin: '8px auto 2px',
                      }}
                    />
                  </div>
                </div>

                {(prevScreen || nextScreen) && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                      flexWrap: 'wrap',
                      marginTop: 20,
                      paddingTop: 14,
                      borderTop: '1px solid var(--border)',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                    }}
                  >
                    {prevScreen ? (
                      <a
                        href={`#${prevScreen.id}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        <ArrowUp size={14} />
                        <span>{t(prevScreen.title)}</span>
                      </a>
                    ) : (
                      <span />
                    )}
                    {nextScreen && (
                      <a
                        href={`#${nextScreen.id}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          color: 'var(--trust-green-dark)',
                          marginLeft: 'auto',
                        }}
                      >
                        <span>{t(nextScreen.title)}</span>
                        <ArrowDown size={14} />
                      </a>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </>
  )
}
