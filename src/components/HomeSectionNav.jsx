import React, { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const sections = [
  { id: 'hero', label: { en: 'Top', hi: 'टॉप' } },
  { id: 'modules', label: { en: 'Modules', hi: 'मॉड्यूल' } },
  { id: 'billing', label: { en: 'Billing', hi: 'बिलिंग' } },
  { id: 'tour', label: { en: 'Tour', hi: 'झलक' } },
  { id: 'calculator', label: { en: 'Calculator', hi: 'कैलकुलेटर' } },
  { id: 'docs', label: { en: 'Docs', hi: 'गाइड' } },
  { id: 'highlights', label: { en: 'Highlights', hi: 'खासियत' } },
]

export function HomeSectionNav() {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState('hero')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateActive = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setVisible(y > 260)

      let current = 'hero'
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= window.innerHeight * 0.36) {
          current = s.id
        }
      }
      setActiveId(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const activeSection = sections.find((s) => s.id === activeId) || sections[0]
  const activeIdx = sections.findIndex((s) => s.id === activeId)
  const nextSection = sections[(activeIdx + 1) % sections.length]

  return (
    <>
      <nav
        className={`section-rail${visible ? ' visible' : ''}`}
        aria-label={t({ en: 'Home page sections', hi: 'होम पेज सेक्शन' })}
      >
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`section-rail-dot${activeId === s.id ? ' active' : ''}`}
            onClick={() => scrollTo(s.id)}
            title={t(s.label)}
            aria-label={t(s.label)}
            aria-current={activeId === s.id ? 'true' : undefined}
          >
            <span className="rail-label">{t(s.label)}</span>
            <span className="rail-pip" />
          </button>
        ))}
      </nav>

      <button
        type="button"
        className={`mobile-section-pill${visible ? ' visible' : ''}`}
        onClick={() => scrollTo(nextSection.id)}
        aria-label={t({
          en: `Current section ${activeSection.label.en}. Tap to jump to ${nextSection.label.en}`,
          hi: `मौजूदा सेक्शन ${activeSection.label.hi}। आगे बढ़ने के लिए टैप करें`,
        })}
      >
        <span className="msp-dot" aria-hidden="true" />
        <span className="msp-text">{t(activeSection.label)}</span>
        <span className="msp-count">
          {activeIdx + 1}/{sections.length}
        </span>
      </button>
    </>
  )
}
