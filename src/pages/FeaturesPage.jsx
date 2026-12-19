import React from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart3,
  BellRing,
  CheckCircle2,
  Info,
  Package,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { featureGroups } from '../data/content'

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

export function FeaturesPage() {
  const { t } = useLanguage()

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
          <div className="info-banner">
            <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              {t({
                en: 'Core billing, khata, cashbook, inventory, and reporting run offline inside the Android app. Optional integrations (Cloud Backup, Staff access, SMS gateway, and Add-ons) support configurable endpoints with automatic local fallback.',
                hi: 'मुख्य बिलिंग, खाता, कैशबुक, इन्वेंटरी और रिपोर्ट ऐप के अंदर ऑफलाइन चलते हैं। वैकल्पिक इंटीग्रेशन (क्लाउड बैकअप, स्टाफ एक्सेस, SMS, ऐड-ऑन) लोकल फ़ॉलबैक के साथ कॉन्फ़िगरेबल हैं।',
              })}
            </span>
          </div>

          <div className="grid-2">
            {featureGroups.map((group) => {
              const Icon = iconMap[group.icon] || Sparkles
              return (
                <article id={group.id} key={group.id} className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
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
                  <p>{t(group.summary)}</p>
                  <ul className="check-list" style={{ marginTop: 4 }}>
                    {group.points.map((pt, i) => (
                      <li key={i}>
                        <CheckCircle2 size={16} />
                        <span>{t(pt)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>

          <div className="card paper" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h3>{t({ en: 'Want to see how each screen looks and works?', hi: 'देखना चाहते हैं हर स्क्रीन कैसे काम करती है?' })}</h3>
              <p>{t({ en: 'Read the screen-by-screen walkthrough or follow the step-by-step usage guide.', hi: 'स्क्रीन-दर-स्क्रीन गाइड या उपयोग गाइड पढ़ें।' })}</p>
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
