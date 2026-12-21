import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  BellRing,
  CheckCircle2,
  Package,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { featureGroups } from '../data/content'
import { TiltCard } from '../components/TiltCard'

const iconMap = {
  users: Users,
  bell: BellRing,
  receipt: ReceiptText,
  wallet: Wallet,
  package: Package,
  chart: BarChart3,
  shield: ShieldCheck,
  sparkles: Sparkles,
}

const filterCategories = [
  {
    id: 'all',
    label: { en: 'All Modules', hi: 'सभी मॉड्यूल' },
    moduleIds: null,
  },
  {
    id: 'ledger',
    label: { en: 'Ledger & Recovery', hi: 'खाता और वसूली' },
    moduleIds: ['parties-khata', 'collection-reminders'],
  },
  {
    id: 'billing',
    label: { en: 'Billing & Cash', hi: 'बिलिंग और कैश' },
    moduleIds: ['billing-invoicing', 'cashbook'],
  },
  {
    id: 'stock',
    label: { en: 'Stock & Reports', hi: 'स्टॉक और रिपोर्ट' },
    moduleIds: ['inventory-services', 'reports-gst'],
  },
  {
    id: 'admin',
    label: { en: 'Admin & Add-ons', hi: 'स्टाफ और ऐड-ऑन' },
    moduleIds: ['staff-profile-security', 'addons-ecosystem'],
  },
]

const relatedScreenMap = {
  'parties-khata': { id: 'khata', label: { en: 'Khata & Party Ledger', hi: 'खाता और पार्टी लेज़र' } },
  'collection-reminders': { id: 'collection', label: { en: 'Collection Hub', hi: 'कलेक्शन हब' } },
  'billing-invoicing': { id: 'billing-voice', label: { en: 'Billing Cart & Voice', hi: 'बिलिंग कार्ट व वॉइस' } },
  cashbook: { id: 'cashbook', label: { en: 'Cashbook (Galla)', hi: 'कैशबुक (गल्ला)' } },
  'inventory-services': { id: 'stock-services', label: { en: 'Inventory & Services', hi: 'इन्वेंटरी और सर्विसेज़' } },
  'reports-gst': { id: 'reports-gst', label: { en: 'Reports & GST Exports', hi: 'रिपोर्ट और GST एक्सपोर्ट' } },
  'staff-profile-security': { id: 'more-staff-addons', label: { en: 'More & Settings', hi: 'मोर और सेटिंग्स' } },
  'addons-ecosystem': { id: 'more-staff-addons', label: { en: 'Add-Ons & Endpoints', hi: 'ऐड-ऑन और सेटिंग्स' } },
}

export function FeaturesPage() {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('all')

  const visibleGroups = useMemo(() => {
    const category = filterCategories.find((c) => c.id === activeCategory)
    if (!category || !category.moduleIds) return featureGroups
    return featureGroups.filter((group) => category.moduleIds.includes(group.id))
  }, [activeCategory])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">
            {t({ en: 'All 8 Service Modules', hi: 'सभी 8 सेवा मॉड्यूल' })}
          </span>
          <h1>{t({ en: 'Features & Services Provided', hi: 'फीचर्स और दी जाने वाली सेवाएं' })}</h1>
          <p>
            {t({
              en: 'A complete breakdown of the capabilities offered inside the BillBook / KhataX Android application. These services operate inside the mobile app — not directly on this documentation website.',
              hi: 'BillBook / KhataX Android ऐप के अंदर मिलने वाली सभी सुविधाओं और सेवाओं का पूरा विवरण। ये सेवाएं मोबाइल ऐप में चलती हैं — इस वेबसाइट पर नहीं।',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 22 }}>
          <div className="showcase-split" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '26px', boxShadow: 'var(--shadow-sm)' }}>
            <div>
              <span className="pill amber">{t({ en: 'Built for Real Shops', hi: 'असली दुकानों के लिए' })}</span>
              <h2 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.85rem)', marginBottom: 10 }}>
                {t({ en: '8 Integrated Offline-First Modules', hi: '8 एकीकृत ऑफलाइन-फर्स्ट मॉड्यूल' })}
              </h2>
              <p style={{ color: 'var(--ink-secondary)', marginBottom: 0 }}>
                {t({
                  en: 'Core billing, khata, cashbook, inventory, and reporting run offline inside the Android app. Optional integrations (Cloud Backup, Staff access, SMS gateway, and Add-ons) support configurable endpoints with automatic local fallback.',
                  hi: 'मुख्य बिलिंग, खाता, कैशबुक, इन्वेंटरी और रिपोर्ट ऐप के अंदर ऑफलाइन चलते हैं। वैकल्पिक इंटीग्रेशन (क्लाउड बैकअप, स्टाफ एक्सेस, SMS, ऐड-ऑन) लोकल फ़ॉलबैक के साथ कॉन्फ़िगरेबल हैं।',
                })}
              </p>
            </div>
            <TiltCard className="art-3d-frame" maxTilt={6} style={{ maxWidth: 380, justifySelf: 'end', width: '100%' }}>
              <img
                src={`${import.meta.env.BASE_URL}assets/billing-3d.jpg`}
                alt={t({ en: '3D billing printer and invoice graphic', hi: '3D बिलिंग प्रिंटर और इनवॉइस ग्राफिक' })}
              />
            </TiltCard>
          </div>

          <div
            className="filter-bar"
            role="tablist"
            aria-label={t({ en: 'Filter feature modules', hi: 'फीचर मॉड्यूल फ़िल्टर करें' })}
          >
            {filterCategories.map((cat) => {
              const count = cat.moduleIds ? cat.moduleIds.length : featureGroups.length
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-chip${isActive ? ' active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {t(cat.label)} ({count})
                </button>
              )
            })}
          </div>

          <div className="grid-2">
            {visibleGroups.map((group) => {
              const Icon = iconMap[group.icon] || Sparkles
              const relatedScreen = relatedScreenMap[group.id]
              return (
                <article
                  id={group.id}
                  key={group.id}
                  className="card"
                  style={{ position: 'relative', overflow: 'hidden', scrollMarginTop: 90 }}
                >
                  <span className="feature-card-num" aria-hidden="true">
                    {group.number}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, position: 'relative' }}>
                    <div className="icon-box">
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="tag green" style={{ marginBottom: 4 }}>
                        {t({ en: 'Module', hi: 'मॉड्यूल' })} {group.number}
                      </span>
                      <h3>{t(group.title)}</h3>
                    </div>
                  </div>
                  <p style={{ position: 'relative' }}>{t(group.summary)}</p>
                  <ul className="check-list" style={{ marginTop: 4, flex: 1, position: 'relative' }}>
                    {group.points.map((pt, i) => (
                      <li key={i}>
                        <CheckCircle2 size={16} />
                        <span>{t(pt)}</span>
                      </li>
                    ))}
                  </ul>
                  {relatedScreen && (
                    <div
                      style={{
                        marginTop: 8,
                        paddingTop: 12,
                        borderTop: '1px solid var(--border)',
                        position: 'relative',
                      }}
                    >
                      <Link
                        to={`/screens#${relatedScreen.id}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          color: 'var(--trust-green-dark)',
                        }}
                      >
                        <span>
                          {t({ en: 'See related screen', hi: 'संबंधित स्क्रीन देखें' })}:{' '}
                          {t(relatedScreen.label)}
                        </span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          <div
            className="card paper"
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <h3>
                {t({
                  en: 'Want to see how each screen looks and works?',
                  hi: 'देखना चाहते हैं हर स्क्रीन कैसे काम करती है?',
                })}
              </h3>
              <p>
                {t({
                  en: 'Read the screen-by-screen walkthrough or follow the step-by-step usage guide.',
                  hi: 'स्क्रीन-दर-स्क्रीन गाइड या उपयोग गाइड पढ़ें।',
                })}
              </p>
            </div>
            <div className="btn-row" style={{ marginBottom: 0 }}>
              <Link to="/screens" className="btn btn-primary">
                {t({ en: 'Open Screens Guide', hi: 'स्क्रीन्स गाइड खोलें' })}
              </Link>
              <Link to="/usage" className="btn btn-secondary">
                {t({ en: 'Usage Guide', hi: 'उपयोग गाइड' })}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
