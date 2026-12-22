import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  Database,
  FileText,
  Languages,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  Tag,
  Users,
  WifiOff,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

export function AboutPage() {
  const { t } = useLanguage()

  const principles = [
    {
      icon: WifiOff,
      tone: 'green',
      title: { en: 'Offline-First', hi: 'ऑफलाइन-फर्स्ट' },
      desc: {
        en: 'Core billing, udhaar, cashbook, and stock tools run smoothly on-device without waiting for mobile data or Wi-Fi.',
        hi: 'मुख्य बिलिंग, उधार, कैशबुक और स्टॉक टूल्स बिना मोबाइल डेटा या Wi-Fi के फोन पर सुचारु रूप से चलते हैं।',
      },
    },
    {
      icon: Lock,
      tone: 'amber',
      title: { en: 'Merchant Privacy', hi: 'व्यापारी की गोपनीयता' },
      desc: {
        en: 'Business records stay inside local Room (SQLite) storage by default with optional 4-digit PIN lock and zero forced cloud sync.',
        hi: 'आपका बिज़नेस डेटा डिफ़ॉल्ट रूप से लोकल Room (SQLite) स्टोरेज में रहता है—4-अंकों के PIN लॉक के साथ।',
      },
    },
    {
      icon: Languages,
      tone: 'green',
      title: { en: 'Indian Languages', hi: 'भारतीय भाषाएँ' },
      desc: {
        en: `Designed for local counters across India with support for ${siteConfig.supportedLanguagesCount} languages and familiar Hindi/English terms.`,
        hi: `भारत भर के दुकानदारों के लिए ${siteConfig.supportedLanguagesCount} भाषाओं और सरल हिंदी/अंग्रेज़ी शब्दों के समर्थन के साथ डिज़ाइन किया गया।`,
      },
    },
  ]

  const details = [
    {
      icon: Smartphone,
      label: { en: 'Application Name', hi: 'एप्लिकेशन नाम' },
      value: siteConfig.brandName,
    },
    {
      icon: Building2,
      label: { en: 'Developer / Publisher', hi: 'डेवलपर / पब्लिशर' },
      value: `${siteConfig.companyName} — ${siteConfig.developerName}`,
    },
    {
      icon: Tag,
      label: { en: 'Documentation Version', hi: 'डॉक्यूमेंटेशन संस्करण' },
      value: `${siteConfig.appVersion} (${siteConfig.lastUpdated})`,
    },
    {
      icon: Layers,
      label: { en: 'Platform', hi: 'प्लेटफ़ॉर्म' },
      value: 'Android (Kotlin + Jetpack Compose + Room)',
    },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">{t({ en: 'About', hi: 'परिचय' })}</span>
          <h1>{t({ en: `About ${siteConfig.brandName}`, hi: `${siteConfig.brandName} के बारे में` })}</h1>
          <p>
            {t({
              en: 'Built to make daily billing, udhaar tracking, inventory, and GST reporting effortless for Indian shopkeepers—even without reliable internet.',
              hi: 'भारतीय दुकानदारों के लिए रोज़ाना की बिलिंग, उधार हिसाब, इन्वेंटरी और GST रिपोर्टिंग को आसान बनाने के लिए बनाया गया—बिना इंटरनेट के भी।',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 28 }}>
          {/* 3-Column Principles Strip */}
          <div>
            <div className="section-header" style={{ marginBottom: 18 }}>
              <h2>{t({ en: 'Core Product Principles', hi: 'हमारे मुख्य सिद्धांत' })}</h2>
              <p>
                {t({
                  en: 'Every screen and workflow in the app is guided by three commitments to Indian merchants.',
                  hi: 'ऐप की हर स्क्रीन और वर्कफ़्लो भारतीय दुकानदारों के प्रति तीन प्रतिबद्धताओं पर आधारित है।',
                })}
              </p>
            </div>
            <div className="grid-3">
              {principles.map((item) => {
                const Icon = item.icon
                return (
                  <article key={item.title.en} className="card">
                    <div className={`icon-box${item.tone === 'amber' ? ' amber' : ''}`}>
                      <Icon size={20} />
                    </div>
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.desc)}</p>
                  </article>
                )
              })}
            </div>
          </div>

          {/* 2x2 About Cards */}
          <div className="grid-2">
            <article className="card">
              <div className="icon-box"><Smartphone size={20} /></div>
              <h3>{t({ en: 'Our Mission', hi: 'हमारा उद्देश्य' })}</h3>
              <p>
                {t({
                  en: 'Small and medium merchants across India need simple counter tools that work in their own language, never stall during network drops, and keep full ownership of business records on the device.',
                  hi: 'भारत के छोटे और मध्यम दुकानदारों को ऐसे सरल टूल्स की ज़रूरत है जो उनकी अपनी भाषा में काम करें, नेटवर्क न होने पर रुकें नहीं, और उनके डेटा का नियंत्रण उन्हीं के पास रखें।',
                })}
              </p>
            </article>

            <article className="card">
              <div className="icon-box"><Database size={20} /></div>
              <h3>{t({ en: 'Offline-First Architecture', hi: 'ऑफलाइन-फर्स्ट आर्किटेक्चर' })}</h3>
              <p>
                {t({
                  en: 'The Android app uses a local Room (SQLite) database with non-destructive migrations, Jetpack Compose UI, and local PDF/CSV/JSON generators. Optional cloud backup, staff access, and SMS gateway integrations use configurable endpoints with full offline fallback.',
                  hi: 'Android ऐप में लोकल Room (SQLite) डेटाबेस, Jetpack Compose UI और लोकल PDF/CSV/JSON जनरेटर हैं। वैकल्पिक क्लाउड बैकअप, स्टाफ एक्सेस और SMS इंटीग्रेशन ऑफलाइन फ़ॉलबैक के साथ कॉन्फ़िगरेबल हैं।',
                })}
              </p>
            </article>

            <article className="card">
              <div className="icon-box amber"><Users size={20} /></div>
              <h3>{t({ en: 'Who It Is Built For', hi: 'यह किसके लिए बनाया गया है' })}</h3>
              <p>
                {t({
                  en: 'Kirana stores, general stores, medical shops, salons & parlours, coaching centers, clinics, wholesalers, and independent service providers across India.',
                  hi: 'किराना स्टोर, जनरल स्टोर, मेडिकल शॉप, सैलून/पार्लर, कोचिंग सेंटर, क्लिनिक, होलसेलर और सर्विस प्रोवाइडर्स।',
                })}
              </p>
            </article>

            <article className="card">
              <div className="icon-box amber"><ShieldCheck size={20} /></div>
              <h3>{t({ en: 'About This Website', hi: 'इस वेबसाइट के बारे में' })}</h3>
              <p>
                {t({
                  en: 'This React multi-page website serves strictly as the official public information, documentation, privacy policy, and contact portal for the mobile app.',
                  hi: 'यह React मल्टी-पेज वेबसाइट केवल मोबाइल ऐप की आधिकारिक जानकारी, डॉक्यूमेंटेशन, प्राइवेसी पॉलिसी और संपर्क पोर्टल के रूप में कार्य करती है।',
                })}
              </p>
            </article>
          </div>

          {/* Upgraded Application & Publisher Details Card */}
          <div className="doc-block">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <div className="icon-box">
                <Building2 size={20} />
              </div>
              <div>
                <h2 style={{ marginBottom: 2 }}>
                  {t({ en: 'Application & Publisher Details', hi: 'एप्लिकेशन और पब्लिशर विवरण' })}
                </h2>
                <p style={{ marginBottom: 0, fontSize: '0.9rem' }}>
                  {t({
                    en: 'Official metadata for this documentation portal and the Android app.',
                    hi: 'इस डॉक्यूमेंटेशन पोर्टल और Android ऐप का आधिकारिक विवरण।',
                  })}
                </p>
              </div>
            </div>

            <div className="table-wrap" style={{ marginTop: 18 }}>
              <table className="docs-table kv-table">
                <tbody>
                  {details.map((row) => {
                    const Icon = row.icon
                    return (
                      <tr key={row.label.en}>
                        <th style={{ width: '36%' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                            <Icon size={16} style={{ color: 'var(--trust-green)', flexShrink: 0 }} />
                            <span>{t(row.label)}</span>
                          </span>
                        </th>
                        <td style={{ color: 'var(--ink)', fontWeight: 500 }}>{row.value}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="btn-row" style={{ marginTop: 22, marginBottom: 0 }}>
              <Link to="/features" className="btn btn-secondary">
                {t({ en: 'Explore Features', hi: 'फीचर्स देखें' })}
                <ArrowRight size={16} />
              </Link>
              <Link to="/screens" className="btn btn-secondary">
                <Smartphone size={16} />
                {t({ en: 'Screens Guide', hi: 'स्क्रीन्स गाइड' })}
              </Link>
              <Link to="/privacy-policy" className="btn btn-secondary">
                <FileText size={16} />
                {t({ en: 'Privacy Policy', hi: 'प्राइवेसी पॉलिसी' })}
              </Link>
              <Link to="/contact" className="btn btn-primary">
                <Mail size={16} />
                {t({ en: 'Contact Us', hi: 'संपर्क करें' })}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
